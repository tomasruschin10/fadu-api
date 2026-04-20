import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { Repository } from "typeorm";
import { ChairSuggestion } from "src/models/chairSuggestion.entity";
import { Subject } from "src/models/subject.entity";
import { Opinion } from "src/models/opinion.entity";

@Injectable()
export class ChairSuggestionService {
  constructor(
    @Inject("CHAIR_SUGGESTION_REPOSITORY")
    private readonly repo: Repository<ChairSuggestion>,
    @Inject("SUBJECT_REPOSITORY")
    private readonly subjectRepo: Repository<Subject>,
    @Inject("OPINION_REPOSITORY")
    private readonly opinionRepo: Repository<Opinion>,
  ) {}

  async create(
    userId: number,
    subjectId: number,
    rawName: string,
  ): Promise<ChairSuggestion> {
    const name = rawName.trim().replace(/\s+/g, " ");
    if (name.length < 2) {
      throw new BadRequestException("El nombre debe tener al menos 2 caracteres");
    }

    const pendingCount = await this.repo.count({
      where: { created_by: userId, status: "pending" },
    });
    if (pendingCount >= 5) {
      throw new HttpException(
        "Tenés 5 sugerencias pendientes de revisión. Esperá a que sean procesadas antes de sugerir más.",
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const existingForSubject = await this.repo.findOne({
      where: { created_by: userId, subject_id: subjectId, status: "pending" },
    });
    if (existingForSubject) {
      throw new BadRequestException(
        `Ya tenés una sugerencia pendiente para esta materia (\"${existingForSubject.name}\", id:${existingForSubject.id})`,
      );
    }

    const subject = await this.subjectRepo.findOne({ where: { id: subjectId } });
    if (!subject) throw new NotFoundException("Materia no encontrada");

    const chairs: string[] = subject.chairs ?? [];
    const nameLower = name.toLowerCase();
    if (chairs.some((c) => c.toLowerCase() === nameLower)) {
      throw new BadRequestException("Esa cátedra ya existe en esta materia");
    }

    const existingPending = await this.repo
      .createQueryBuilder("cs")
      .where("cs.subject_id = :subjectId", { subjectId })
      .andWhere("cs.status = :status", { status: "pending" })
      .andWhere("LOWER(cs.name) = :name", { name: nameLower })
      .getOne();
    if (existingPending) {
      return existingPending;
    }

    const suggestion = this.repo.create({
      subject_id: subjectId,
      name,
      created_by: userId,
    });
    return this.repo.save(suggestion);
  }

  async listFiltered(
    status?: "pending" | "approved" | "rejected",
    limit = 50,
    offset = 0,
  ): Promise<{ data: any[]; total: number }> {
    const qb = this.repo.createQueryBuilder("cs").orderBy("cs.created_at", "DESC");
    if (status) qb.where("cs.status = :status", { status });
    const total = await qb.getCount();
    const suggestions = await qb.skip(offset).take(Math.min(limit, 100)).getMany();
    const enriched = [];
    for (const s of suggestions) {
      const subject = await this.subjectRepo.findOne({
        where: { id: s.subject_id },
        relations: ["subjectCategory"],
      });
      enriched.push({
        ...s,
        subject_name: subject?.name ?? null,
        career_name: subject?.subjectCategory?.name ?? null,
        faculty_id: subject?.faculty_id ?? null,
      });
    }
    return { data: enriched, total };
  }

  async listPending(): Promise<any[]> {
    const suggestions = await this.repo.find({
      where: { status: "pending" },
      order: { created_at: "DESC" },
    });

    const enriched = [];
    for (const s of suggestions) {
      const subject = await this.subjectRepo.findOne({
        where: { id: s.subject_id },
        relations: ["subjectCategory"],
      });
      enriched.push({
        ...s,
        subject_name: subject?.name ?? null,
        career_name: subject?.subjectCategory?.name ?? null,
        faculty_id: subject?.faculty_id ?? null,
      });
    }
    return enriched;
  }

  async listMine(userId: number): Promise<ChairSuggestion[]> {
    return this.repo.find({
      where: { created_by: userId },
      order: { created_at: "DESC" },
    });
  }

  async approve(
    suggestionId: number,
    adminId: number,
    overrideName?: string,
  ): Promise<{ suggestion: ChairSuggestion; subject: Subject }> {
    const suggestion = await this.repo.findOne({ where: { id: suggestionId } });
    if (!suggestion) throw new NotFoundException("Sugerencia no encontrada");
    if (suggestion.status !== "pending") {
      throw new BadRequestException("Esta sugerencia ya fue procesada");
    }

    const finalName = overrideName?.trim() || suggestion.name;
    const subject = await this.subjectRepo.findOne({
      where: { id: suggestion.subject_id },
    });
    if (!subject) throw new NotFoundException("Materia no encontrada");

    let chairs: string[] = subject.chairs ?? [];
    chairs = chairs.filter(
      (c) => c.toLowerCase() !== "no especificado" && c.toLowerCase() !== "cátedra única",
    );
    if (!chairs.some((c) => c.toLowerCase() === finalName.toLowerCase())) {
      chairs.push(finalName);
    }
    subject.chairs = chairs;
    await this.subjectRepo.save(subject);

    suggestion.status = "approved";
    suggestion.reviewed_by = adminId;
    suggestion.reviewed_at = new Date();
    suggestion.admin_name = overrideName ? finalName : null;
    await this.repo.save(suggestion);

    await this.repo
      .createQueryBuilder()
      .update(ChairSuggestion)
      .set({
        status: "approved",
        reviewed_by: adminId,
        reviewed_at: new Date(),
        admin_name: finalName,
      })
      .where("subject_id = :sid AND status = :status", {
        sid: suggestion.subject_id,
        status: "pending",
      })
      .andWhere("LOWER(name) = :name", { name: finalName.toLowerCase() })
      .andWhere("id != :id", { id: suggestionId })
      .execute();

    return { suggestion, subject };
  }

  async reject(
    suggestionId: number,
    adminId: number,
    action: "void" | "replace",
    replacementName?: string,
    reason?: string,
  ): Promise<ChairSuggestion> {
    const suggestion = await this.repo.findOne({ where: { id: suggestionId } });
    if (!suggestion) throw new NotFoundException("Sugerencia no encontrada");
    if (suggestion.status !== "pending") {
      throw new BadRequestException("Esta sugerencia ya fue procesada");
    }

    if (action === "void") {
      await this.opinionRepo
        .createQueryBuilder()
        .update(Opinion)
        .set({ professor: "No especificado" })
        .where("subject_id = :sid AND professor = :prof", {
          sid: suggestion.subject_id,
          prof: suggestion.name,
        })
        .execute();
    } else if (action === "replace" && replacementName?.trim()) {
      await this.opinionRepo
        .createQueryBuilder()
        .update(Opinion)
        .set({ professor: replacementName.trim() })
        .where("subject_id = :sid AND professor = :prof", {
          sid: suggestion.subject_id,
          prof: suggestion.name,
        })
        .execute();
    }

    suggestion.status = "rejected";
    suggestion.reviewed_by = adminId;
    suggestion.reviewed_at = new Date();
    suggestion.reject_reason = reason ?? null;
    return this.repo.save(suggestion);
  }

  async pendingCount(): Promise<number> {
    return this.repo.count({ where: { status: "pending" } });
  }

  getQueryRunner() {
    return this.repo.manager.connection.createQueryRunner();
  }

  async bulkFromScrape(
    entries: {
      subject_id: number;
      name: string;
      source_url?: string;
      source?: string;
      confidence?: "high" | "medium" | "low";
    }[],
  ): Promise<{ created: number; skipped: number; total: number }> {
    let created = 0;
    let skipped = 0;

    for (const entry of entries) {
      const name = entry.name.trim().replace(/\s+/g, " ");
      if (name.length < 2) { skipped++; continue; }

      const existing = await this.repo
        .createQueryBuilder("cs")
        .where("cs.subject_id = :sid", { sid: entry.subject_id })
        .andWhere("LOWER(cs.name) = :name", { name: name.toLowerCase() })
        .getOne();

      if (existing) { skipped++; continue; }

      const suggestion = this.repo.create({
        subject_id: entry.subject_id,
        name,
        created_by: 0,
        source_url: entry.source_url ?? null,
        source: entry.source ?? null,
        confidence: entry.confidence ?? null,
      });
      await this.repo.save(suggestion);
      created++;
    }

    return { created, skipped, total: entries.length };
  }

  async bulkApprove(
    ids: number[],
    adminId: number,
  ): Promise<{ approved: number; skipped: number; failed: number }> {
    let approved = 0;
    let skippedCount = 0;
    let failed = 0;

    for (const id of ids) {
      try {
        const suggestion = await this.repo.findOne({ where: { id } });
        if (!suggestion || suggestion.status !== "pending") {
          skippedCount++;
          continue;
        }

        const subject = await this.subjectRepo.findOne({
          where: { id: suggestion.subject_id },
        });
        if (!subject) { failed++; continue; }

        let chairs: string[] = subject.chairs ?? [];
        chairs = chairs.filter(
          (c) => c.toLowerCase() !== "no especificado" && c.toLowerCase() !== "cátedra única",
        );
        if (!chairs.some((c) => c.toLowerCase() === suggestion.name.toLowerCase())) {
          chairs.push(suggestion.name);
        }
        subject.chairs = chairs;
        await this.subjectRepo.save(subject);

        suggestion.status = "approved";
        suggestion.reviewed_by = adminId;
        suggestion.reviewed_at = new Date();
        await this.repo.save(suggestion);
        approved++;
      } catch {
        failed++;
      }
    }

    return { approved, skipped: skippedCount, failed };
  }
}
