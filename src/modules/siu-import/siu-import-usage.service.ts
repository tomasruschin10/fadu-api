import { HttpException, HttpStatus, Inject, Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { SiuImportUsage } from "src/models/siuImportUsage.entity";

const DAILY_LIMIT = 5;
const LIFETIME_LIMIT = 50;

@Injectable()
export class SiuImportUsageService {
  constructor(
    @Inject("SIU_IMPORT_USAGE_REPOSITORY")
    private readonly usageRepository: Repository<SiuImportUsage>,
  ) {}

  async checkLimits(userId: number): Promise<void> {
    const row = await this.usageRepository.findOne({
      where: { user_id: userId },
    });

    if (!row) {
      // First import ever — no limits hit
      return;
    }

    if (row.count_lifetime >= LIFETIME_LIMIT) {
      throw new HttpException(
        "Alcanzaste el límite total de imports del SIU. Contactanos si necesitás más.",
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    // Determine effective count_today: reset in memory if last_reset_at is before today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastReset = row.last_reset_at ? new Date(row.last_reset_at as any) : null;
    const effectiveCountToday =
      lastReset && lastReset >= today ? row.count_today : 0;

    if (effectiveCountToday >= DAILY_LIMIT) {
      throw new HttpException(
        "Alcanzaste el límite diario de imports del SIU (5 por día). Volvé a intentar mañana.",
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
  }

  async incrementUsage(userId: number): Promise<void> {
    // Atomic UPSERT: resets count_today when the calendar day changed
    await this.usageRepository.manager.query(
      "INSERT INTO `siu_import_usage` (`user_id`, `count_lifetime`, `count_today`, `last_reset_at`) " +
        "VALUES (?, 1, 1, NOW()) " +
        "ON DUPLICATE KEY UPDATE " +
        "  `count_lifetime` = `count_lifetime` + 1, " +
        "  `count_today` = CASE " +
        "    WHEN `last_reset_at` IS NULL OR DATE(`last_reset_at`) < DATE(NOW()) THEN 1 " +
        "    ELSE `count_today` + 1 " +
        "  END, " +
        "  `last_reset_at` = NOW()",
      [userId],
    );
  }
}
