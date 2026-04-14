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
}
