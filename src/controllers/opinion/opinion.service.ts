import {
  HttpStatus,
  Injectable,
  HttpException,
  BadRequestException,
} from "@nestjs/common";
import { ActivityRepository } from "src/modules/database/repositories/activityRepository.service";
import { OpinionTagRepository } from "src/modules/database/repositories/opinionTagRepository.service";
import { SubjectRepository } from "src/modules/database/repositories/subjectRepository.service";
import { TagRepository } from "src/modules/database/repositories/tagRepository.service";
import { OpinionRepository } from "../../modules/database/repositories/opinionRepository.service";
import { OpinionReportRepository } from "../../modules/database/repositories/opinionReportRepository.service";
import { OpinionUsefulRepository } from "../../modules/database/repositories/opinionUsefulRepository.service";
import { UserBlockRepository } from "src/modules/database/repositories/userBlockRepository.service";
import { UserActionService } from "../userAction/userAction.service";
import { PaginationResponseDto } from "src/modules/shared/dto/response-pagination.dto";
import { Opinion } from "src/models/opinion.entity";
import { OpinionQueryParams } from "./interfaces/opinion.interfaces";
import { classToPlain, instanceToPlain, plainToClass, plainToInstance } from "class-transformer";
import { OpinionDto } from "./dto/OpinionDto.dto";
import { NotificationService } from "../notifications/notification.service";
import { publicOpinion } from "src/common/privacy";

const VALID_REPORT_REASONS = new Set([
  "spam",
  "offensive",
  "false_info",
  "other",
]);

@Injectable()
export class OpinionService {
  constructor(
    private readonly opinionRepository: OpinionRepository,
    private readonly opinionTagRepository: OpinionTagRepository,
    private readonly tagRepository: TagRepository,
    private readonly activityRepository: ActivityRepository,
    private readonly subjectRepository: SubjectRepository,
    private readonly UserActionService: UserActionService,
    private readonly opinionReportRepository: OpinionReportRepository,
    private readonly opinionUsefulRepository: OpinionUsefulRepository,
    private readonly notifications: NotificationService,
    private readonly userBlockRepository: UserBlockRepository,
  ) {}

  async toggleUseful(opinionId: number, userId: number) {
    const opinion = await this.opinionRepository.getById(opinionId);
    if (!opinion) {
      throw new HttpException("opinion not found", HttpStatus.NOT_FOUND);
    }
    const result = await this.opinionUsefulRepository.toggle(opinionId, userId);

    if (
      result?.liked &&
      opinion.student_id &&
      opinion.student_id !== userId
    ) {
      const subjectName = opinion.subject?.name ?? "tu opinión";
      this.notifications
        .sendOne({
          userId: opinion.student_id,
          title: "¡Tu opinión fue útil!",
          body: `A alguien le sirvió tu opinión sobre ${subjectName}`,
          type: "opinion",
          referenceId: opinionId,
          mode: "auto",
        })
        .catch(() => undefined);
    }

    return result;
  }

  async report(
    opinionId: number,
    userId: number,
    reason: string,
  ): Promise<{ statusCode: number; message: string }> {
    if (!reason || !VALID_REPORT_REASONS.has(reason)) {
      throw new BadRequestException(["invalid reason"]);
    }
    const opinion = await this.opinionRepository.getById(opinionId);
    if (!opinion) {
      throw new HttpException("opinion not found", HttpStatus.NOT_FOUND);
    }
    const existing = await this.opinionReportRepository.findByOpinionAndUser(
      opinionId,
      userId,
    );
    if (existing) {
      return { statusCode: 201, message: "already reported" };
    }
    await this.opinionReportRepository.create(opinionId, userId, reason);
    return { statusCode: 201, message: "reported" };
  }

  async listReports(): Promise<any[]> {
    const aggregated = await this.opinionReportRepository.listAggregated();
    const withOpinions = await Promise.all(
      aggregated.map(async (r) => {
        const opinion = await this.opinionRepository.getById(r.opinion_id);
        return { ...r, opinion };
      }),
    );
    return withOpinions;
  }

  async dismissReports(opinionId: number): Promise<{ statusCode: number; deleted: number }> {
    const deleted = await this.opinionReportRepository.deleteByOpinionId(opinionId);
    return { statusCode: 200, deleted };
  }

  async create(request: any, user_id: any) {
    const tags = request.tags;
    delete request.tags;
    request.student_id = user_id;
      var opinion = await this.opinionRepository.create(request);
      // Convertir Moment a Date si es necesario (no se usa aquí)
      let oldTag = [0];
      for (let tag of tags) {
        oldTag.push((await this.addTags(tag, opinion.id)).tag_id);
      }

    opinion = await this.opinionRepository.getById(opinion.id);

    if (request.subject_id) {
      this.subjectRepository.update(request.subject_id, {
        ai_summary_updated_at: null,
      } as any).catch(() => undefined);
    }

    await this.createActivity(opinion, user_id);
    await this.UserActionService.checkAndCreateAction("ADD_OPINION", opinion.student_id)
    await this.UserActionService.checkAndCreateAction("ACHIEVE_10_OPINIONS", opinion.student_id);

    // Fire-and-forget in-app notifications to peers cursando this subject.
    this.notifyOpinionCreated(opinion, user_id).catch(() => undefined);

    return opinion;
  }

  private async notifyOpinionCreated(opinion: any, authorId: number) {
    const subjectId = opinion?.subject_id;
    if (!subjectId) return;
    const userIds = (
      await this.notifications.getUsersInProgressForSubject(subjectId)
    ).filter((id) => id !== authorId);
    if (userIds.length === 0) return;
    const subjectName = opinion?.subject?.name ?? "una materia que cursás";
    await this.notifications.sendMany(
      userIds,
      "Nueva opinión",
      `Alguien dejó una opinión en ${subjectName}`,
      "opinion",
      opinion.id,
      "auto",
    );
  }

  async createActivity(opinion: any, user_id: any) {
    let subject = await this.subjectRepository.getById(opinion.subject_id);
    let activity = {
      user_id: user_id,
      action: "Comentaste",
      subject_id: subject.id,
      opinions_count: subject.opinionsCount,
      title: subject.name,
      description: `en la materia ${subject.name}`,
      type: "Comentario",
    };

    await this.activityRepository.create(activity);
  }

  async addTags(tag: any, opinion_id: any) {
    if (tag.id && !(await this.tagRepository.findTag(tag.id)))
      return "not existent id";
    let tagByName = await this.tagRepository.findTag(tag.name.toUpperCase());
    if (tag.name && tagByName)
      tag.id = (await this.tagRepository.findTag(tag.name.toUpperCase())).id;
    if (!tag.id) {
      let newTag = await this.tagRepository.create({
        name: tag.name.toUpperCase(),
      });
      tag.id = newTag.id;
    }
    tag = await this.opinionTagRepository.create(opinion_id, tag.id);
    return tag;
  }

  async getAll(data, faculty_id: number | null, userId: number | null = null) {
    if (data.subject_id) {
      try {
        const subject = await this.subjectRepository.getById(data.subject_id);
        const catName = subject?.subjectCategory?.name ?? "";
        if (catName.toUpperCase().includes("CBC")) {
          const subjectName = (subject?.name ?? "")
            .replace(/^\d+\.\s*/, "")
            .trim();
          if (subjectName.length > 3) {
            const allSubjects = await this.subjectRepository.getMany();
            const sameNameIds = allSubjects
              .filter((s: any) => {
                const clean = (s.name ?? "").replace(/^\d+\.\s*/, "").trim();
                return clean === subjectName && s.id !== subject.id;
              })
              .map((s: any) => s.id);
            if (sameNameIds.length > 0) {
              data = { ...data, subject_ids: [+data.subject_id, ...sameNameIds] };
              delete data.subject_id;
            }
          }
        }
      } catch {}
    }

    const blockedUserIds = userId
      ? await this.userBlockRepository.getMutuallyBlockedIds(userId)
      : [];
    let opinions = await this.opinionRepository.getAll(data, faculty_id, blockedUserIds);
    if (opinions && opinions.length > 0) {
      const ids = opinions.map((o: any) => o.id);
      const counts = await this.opinionUsefulRepository.countByOpinionIds(ids);
      const liked = userId
        ? await this.opinionUsefulRepository.likedByUser(userId, ids)
        : new Set<number>();
      opinions = opinions.map((o: any) => {
        const facultyName = o.subject?.subjectCategory?.name ?? null;
        return {
          ...publicOpinion(o, { keepIds: true, viewerId: userId }),
          usefulCount: counts.get(o.id) || 0,
          usefulByMe: liked.has(o.id),
          faculty_name: facultyName,
        };
      });
    }
    return opinions;
  }

  async getAllForWeb(query: OpinionQueryParams):Promise<PaginationResponseDto<OpinionDto[]>> {
    let subjectIds = [];
    if (!query.subject_id && query.faculty_id) {
      const subjects = await this.subjectRepository.getManyByFaculty(+query.faculty_id);
      subjectIds = subjects.map((subject) => subject.id);
    }
    const facultadId = query.faculty_id || null;
    const { total, opinions } = await this.opinionRepository.getAllForWeb(query, subjectIds || null, facultadId ? +facultadId : null);
      return {
        data: opinions.map(opinion => plainToInstance(OpinionDto, publicOpinion(this.toDto(opinion)))),
        meta: {
          total_elements: total,
          current_page: 1,
          per_page: 20,
          total_pages: 1,
          next_page: null,
          previous_page: null,
        },
      };
  
  }

  async getAllForExport(data, faculty_id: number | null) {
    const opinions = await this.opinionRepository.getAllForExport(data, faculty_id);
    return opinions;
  }

  async getById(id: number) {
    const opinion = await this.opinionRepository.getById(id);
    return opinion;
  }

  async getSitemapPublic(minLength: number) {
    return await this.opinionRepository.getSitemapPublic(minLength);
  }

  async update(id: number, request: any) {
    let tags = request.tags;
    delete request.tags;
    await this.deleteTags(await this.getById(id));
    for (let tag of tags) {
      await this.addTags(tag, id);
    }
    const opinion = await this.opinionRepository.update(id, request);
    if (!opinion)
      throw new HttpException("incorrect data", HttpStatus.BAD_REQUEST);
    return opinion;
  }

  async deleteTags(opinion: any) {
    for (let opinionTag of opinion.opinionTags) {
      await this.opinionTagRepository.delete(opinionTag.id);
    }
  }

  async delete(id: number) {
    const opinion = await this.opinionRepository.delete(id);

    return { statusCode: 200, message: "removed" };
  }

  private toDto(opinion: Opinion) {
    const plain = instanceToPlain(opinion);
    let createdAt: Date;
    if (opinion.created_at instanceof Date) {
      createdAt = opinion.created_at;
    } else if (typeof opinion.created_at === 'string' || typeof opinion.created_at === 'number') {
      createdAt = new Date(opinion.created_at);
    } else {
      createdAt = new Date(); // fallback para evitar crash
    }
    // Usar fechas en UTC para evitar problemas de timezone
    const now = new Date();
    const utcNow = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    const utcCreated = Date.UTC(createdAt.getUTCFullYear(), createdAt.getUTCMonth(), createdAt.getUTCDate());
    const diffDays = (utcNow - utcCreated) / (1000 * 60 * 60 * 24);
    const isNew = diffDays >= 0 && diffDays < 7;
    // LOGS PARA DEBUG
    console.log('[isNew DEBUG]', {
      opinionId: opinion.id,
      createdAt: createdAt.toISOString(),
      now: now.toISOString(),
      utcNow,
      utcCreated,
      diffDays,
      isNew
    });
    (plain as any).isNew = isNew;
    return plain;
  }
}
