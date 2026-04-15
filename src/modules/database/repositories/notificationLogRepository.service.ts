import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { NotificationLog } from "../../../models/notificationLog.entity";

@Injectable()
export class NotificationLogRepository {
  constructor(
    @Inject("NOTIFICATION_LOG_REPOSITORY")
    private repo: Repository<NotificationLog>,
  ) {}

  async create(
    userId: number,
    type: string,
    referenceId: number | null,
    wasPush: boolean,
  ): Promise<NotificationLog> {
    const row = this.repo.create({
      user_id: userId,
      type,
      reference_id: referenceId,
      was_push: wasPush ? 1 : 0,
    });
    return this.repo.save(row);
  }

  async existsForUser(
    userId: number,
    type: string,
    referenceId: number,
  ): Promise<boolean> {
    const row = await this.repo.findOne({
      where: { user_id: userId, type, reference_id: referenceId },
    });
    return !!row;
  }
}
