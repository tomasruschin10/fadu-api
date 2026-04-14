import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { AiUsage } from "../../../models/aiUsage.entity";

@Injectable()
export class AiUsageRepository {
  constructor(
    @Inject("AI_USAGE_REPOSITORY")
    private aiUsageRepository: Repository<AiUsage>,
  ) {}

  async getCount(userId: number): Promise<number> {
    const row = await this.aiUsageRepository.findOne({
      where: { user_id: userId },
    });
    return row?.count ?? 0;
  }

  async increment(userId: number): Promise<number> {
    const existing = await this.aiUsageRepository.findOne({
      where: { user_id: userId },
    });
    if (existing) {
      existing.count = (existing.count ?? 0) + 1;
      await this.aiUsageRepository.save(existing);
      return existing.count;
    }
    const created = this.aiUsageRepository.create({
      user_id: userId,
      count: 1,
    });
    await this.aiUsageRepository.save(created);
    return 1;
  }
}
