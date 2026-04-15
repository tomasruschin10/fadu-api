import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { AiUpgradeInterest } from "../../../models/aiUpgradeInterest.entity";

@Injectable()
export class AiUpgradeInterestRepository {
  constructor(
    @Inject("AI_UPGRADE_INTEREST_REPOSITORY")
    private repo: Repository<AiUpgradeInterest>,
  ) {}

  async register(userId: number): Promise<{ alreadyRegistered: boolean }> {
    const existing = await this.repo.findOne({
      where: { user_id: userId },
      order: { created_at: "DESC" },
    });
    if (existing) return { alreadyRegistered: true };
    const row = this.repo.create({ user_id: userId });
    await this.repo.save(row);
    return { alreadyRegistered: false };
  }

  async totalCount(): Promise<number> {
    return this.repo.count();
  }

  async distinctUserCount(): Promise<number> {
    const rows = await this.repo
      .createQueryBuilder("a")
      .select("COUNT(DISTINCT a.user_id)", "count")
      .getRawOne<{ count: string }>();
    return rows ? parseInt(rows.count, 10) : 0;
  }
}
