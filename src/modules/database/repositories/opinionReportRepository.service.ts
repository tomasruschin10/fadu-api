import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { OpinionReport } from "../../../models/opinionReport.entity";

@Injectable()
export class OpinionReportRepository {
  constructor(
    @Inject("OPINION_REPORT_REPOSITORY")
    private repo: Repository<OpinionReport>,
  ) {}

  async create(
    opinionId: number,
    userId: number,
    reason: string,
  ): Promise<OpinionReport> {
    const entity = this.repo.create({
      opinion_id: opinionId,
      user_id: userId,
      reason,
    });
    return this.repo.save(entity);
  }

  async findByOpinionAndUser(
    opinionId: number,
    userId: number,
  ): Promise<OpinionReport | null> {
    return this.repo.findOne({
      where: { opinion_id: opinionId, user_id: userId },
    });
  }

  /**
   * Returns aggregated reports grouped by opinion:
   * each row has opinion_id, total count, comma-separated reasons,
   * and the latest report timestamp. Most recent first.
   */
  async listAggregated(): Promise<
    Array<{
      opinion_id: number;
      count: number;
      reasons: string;
      last_at: Date;
    }>
  > {
    const raw = await this.repo
      .createQueryBuilder("r")
      .select("r.opinion_id", "opinion_id")
      .addSelect("COUNT(*)", "count")
      .addSelect("GROUP_CONCAT(DISTINCT r.reason)", "reasons")
      .addSelect("MAX(r.created_at)", "last_at")
      .groupBy("r.opinion_id")
      .orderBy("last_at", "DESC")
      .getRawMany();

    return raw.map((r) => ({
      opinion_id: Number(r.opinion_id),
      count: Number(r.count),
      reasons: r.reasons,
      last_at: r.last_at,
    }));
  }

  async deleteByOpinionId(opinionId: number): Promise<number> {
    const res = await this.repo.delete({ opinion_id: opinionId });
    return res.affected ?? 0;
  }
}
