import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { AiPublicUsage } from "../../../models/aiPublicUsage.entity";

@Injectable()
export class AiPublicUsageRepository {
  constructor(
    @Inject("AI_PUBLIC_USAGE_REPOSITORY")
    private repo: Repository<AiPublicUsage>,
  ) {}

  async getCount(date: string): Promise<number> {
    const row = await this.repo.findOne({ where: { date } });
    return row?.count ?? 0;
  }

  async increment(date: string): Promise<void> {
    await this.repo.manager.query(
      "INSERT INTO ai_public_usage (`date`, `count`) VALUES (?, 1) " +
        "ON DUPLICATE KEY UPDATE `count` = `count` + 1",
      [date],
    );
  }
}
