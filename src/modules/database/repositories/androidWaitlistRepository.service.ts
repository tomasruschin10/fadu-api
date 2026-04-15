import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { AndroidWaitlist } from "../../../models/androidWaitlist.entity";

@Injectable()
export class AndroidWaitlistRepository {
  constructor(
    @Inject("ANDROID_WAITLIST_REPOSITORY")
    private repo: Repository<AndroidWaitlist>,
  ) {}

  async register(email: string): Promise<{ created: boolean }> {
    const existing = await this.repo.findOne({ where: { email } });
    if (existing) return { created: false };
    const row = this.repo.create({ email });
    await this.repo.save(row);
    return { created: true };
  }

  async count(): Promise<number> {
    return this.repo.count();
  }
}
