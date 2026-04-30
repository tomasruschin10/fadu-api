import { Injectable, Inject } from "@nestjs/common";
import { Repository, LessThan } from "typeorm";
import { JobOffer, JobOfferSource } from "../../../models/jobOffer.entity";

export type JobOfferListFilter = {
  facultyId?: number;
  source?: JobOfferSource;
  active?: boolean;
  page?: number;
  perPage?: number;
  /** Raw offset in rows. Takes precedence over `page` when provided. */
  offset?: number;
  /** Raw limit in rows. Takes precedence over `perPage` when provided. */
  limit?: number;
};

@Injectable()
export class JobOfferRepository {
  constructor(
    @Inject("JOB_OFFER_REPOSITORY")
    private repo: Repository<JobOffer>,
  ) {}

  async list(
    filter: JobOfferListFilter,
  ): Promise<{ data: JobOffer[]; total: number }> {
    const useRaw =
      typeof filter.offset === "number" || typeof filter.limit === "number";
    let skip: number;
    let take: number;
    if (useRaw) {
      skip = Math.max(0, filter.offset ?? 0);
      take = Math.min(100, Math.max(1, filter.limit ?? 20));
    } else {
      const page = Math.max(1, filter.page ?? 1);
      const perPage = Math.min(100, Math.max(1, filter.perPage ?? 20));
      skip = (page - 1) * perPage;
      take = perPage;
    }
    const qb = this.repo
      .createQueryBuilder("jo")
      .orderBy("jo.created_at", "DESC")
      .skip(skip)
      .take(take);

    if (typeof filter.active === "boolean") {
      qb.andWhere("jo.is_active = :active", { active: filter.active ? 1 : 0 });
    }
    if (filter.source) {
      qb.andWhere("jo.source = :source", { source: filter.source });
    }
    if (filter.facultyId) {
      qb.andWhere(
        "(jo.faculty_ids IS NULL OR JSON_CONTAINS(jo.faculty_ids, :fid))",
        { fid: String(filter.facultyId) },
      );
    }
    const [data, total] = await qb.getManyAndCount();
    return { data, total };
  }

  async getById(id: number): Promise<JobOffer | null> {
    return this.repo.findOne({ where: { id } });
  }

  async create(data: Partial<JobOffer>): Promise<JobOffer> {
    const entity = this.repo.create(data);
    return this.repo.save(entity);
  }

  async upsertBySource(
    source: JobOfferSource,
    sourceId: string,
    data: Partial<JobOffer>,
  ): Promise<{ inserted: boolean; entity: JobOffer }> {
    const existing = await this.repo.findOne({
      where: { source, source_id: sourceId },
    });
    if (existing) {
      // Refresh last_seen_at and reactivate if needed.
      existing.last_seen_at = new Date();
      if (existing.is_active === 0) existing.is_active = 1;
      await this.repo.save(existing);
      return { inserted: false, entity: existing };
    }
    const created = this.repo.create({ ...data, source, source_id: sourceId });
    const saved = await this.repo.save(created);
    return { inserted: true, entity: saved };
  }

  async update(
    id: number,
    data: Partial<JobOffer>,
  ): Promise<JobOffer | null> {
    await this.repo.update(id, data);
    return this.repo.findOne({ where: { id } });
  }

  async deactivateOlderThan(days: number): Promise<number> {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const res = await this.repo
      .createQueryBuilder()
      .update(JobOffer)
      .set({ is_active: 0 })
      .where("(last_seen_at < :cutoff OR last_seen_at IS NULL) AND is_active = 1", { cutoff })
      .execute();
    return res.affected ?? 0;
  }
}
