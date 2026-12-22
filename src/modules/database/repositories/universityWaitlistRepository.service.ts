import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { UniversityWaitlist } from "../../../models/universityWaitlist.entity";

@Injectable()
export class UniversityWaitlistRepository {
  constructor(
    @Inject("UNIVERSITY_WAITLIST_REPOSITORY")
    private repo: Repository<UniversityWaitlist>,
  ) {}

  async register(email: string, universitySlug: string): Promise<{ created: boolean }> {
    const existing = await this.repo.findOne({
      where: { email, university_slug: universitySlug },
    });
    if (existing) return { created: false };
    const row = this.repo.create({ email, university_slug: universitySlug });
    await this.repo.save(row);
    return { created: true };
  }

  async countByUniversity(universitySlug: string): Promise<number> {
    return this.repo.count({ where: { university_slug: universitySlug } });
  }

  async countsAll(): Promise<Record<string, number>> {
    const rows = await this.repo
      .createQueryBuilder("w")
      .select("w.university_slug", "university_slug")
      .addSelect("COUNT(*)", "count")
      .groupBy("w.university_slug")
      .getRawMany<{ university_slug: string; count: string }>();
    const out: Record<string, number> = {};
    for (const r of rows) out[r.university_slug] = Number(r.count);
    return out;
  }
}
