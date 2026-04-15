import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { WeeklyPushLog } from "../../../models/weeklyPushLog.entity";

@Injectable()
export class WeeklyPushLogRepository {
  constructor(
    @Inject("WEEKLY_PUSH_LOG_REPOSITORY")
    private repo: Repository<WeeklyPushLog>,
  ) {}

  /** Returns the Monday (YYYY-MM-DD) of the week containing the given date. */
  static mondayOfWeek(date = new Date()): string {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    const dow = d.getDay(); // 0 Sun..6 Sat
    const offset = dow === 0 ? -6 : 1 - dow;
    d.setDate(d.getDate() + offset);
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
  }

  async getCount(userId: number, weekStart: string): Promise<number> {
    const row = await this.repo.findOne({
      where: { user_id: userId, week_start: weekStart },
    });
    return row?.push_count ?? 0;
  }

  /** Atomically increments using ON DUPLICATE KEY UPDATE. */
  async increment(userId: number, weekStart: string): Promise<void> {
    await this.repo.query(
      "INSERT INTO `weekly_push_log` (`user_id`, `week_start`, `push_count`) " +
        "VALUES (?, ?, 1) " +
        "ON DUPLICATE KEY UPDATE `push_count` = `push_count` + 1",
      [userId, weekStart],
    );
  }
}
