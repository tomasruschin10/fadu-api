import { Injectable, Inject } from "@nestjs/common";
import { Repository, In } from "typeorm";
import {
  InAppNotification,
  InAppNotificationType,
} from "../../../models/inAppNotification.entity";

@Injectable()
export class InAppNotificationRepository {
  constructor(
    @Inject("IN_APP_NOTIFICATION_REPOSITORY")
    private repo: Repository<InAppNotification>,
  ) {}

  async create(
    userId: number,
    title: string,
    body: string,
    type: InAppNotificationType,
    referenceId: number | null,
  ): Promise<InAppNotification> {
    const row = this.repo.create({
      user_id: userId,
      title,
      body,
      type,
      reference_id: referenceId,
    });
    return this.repo.save(row);
  }

  async createMany(
    userIds: number[],
    title: string,
    body: string,
    type: InAppNotificationType,
    referenceId: number | null,
  ): Promise<void> {
    if (userIds.length === 0) return;
    const rows = userIds.map((uid) => ({
      user_id: uid,
      title,
      body,
      type,
      reference_id: referenceId,
    }));
    // Chunk to keep param count under MySQL limits
    const chunk = 500;
    for (let i = 0; i < rows.length; i += chunk) {
      await this.repo
        .createQueryBuilder()
        .insert()
        .into(InAppNotification)
        .values(rows.slice(i, i + chunk))
        .execute();
    }
  }

  async listForUser(
    userId: number,
    page: number,
    perPage: number,
  ): Promise<{ data: InAppNotification[]; total: number }> {
    const [data, total] = await this.repo.findAndCount({
      where: { user_id: userId },
      order: { created_at: "DESC" },
      skip: (page - 1) * perPage,
      take: perPage,
    });
    return { data, total };
  }

  async unreadCount(userId: number): Promise<number> {
    return this.repo.count({ where: { user_id: userId, read: 0 } });
  }

  async markRead(userId: number, id: number): Promise<void> {
    await this.repo.update({ id, user_id: userId }, { read: 1 });
  }

  async markAllRead(userId: number): Promise<void> {
    await this.repo.update({ user_id: userId, read: 0 }, { read: 1 });
  }

  /**
   * Returns the subset of userIds that do NOT already have an unread
   * notification of the given type+referenceId. Used to deduplicate chat
   * notifications: only the first message in a burst wakes up each member.
   */
  async filterUsersWithoutUnread(
    userIds: number[],
    type: InAppNotificationType,
    referenceId: number,
  ): Promise<number[]> {
    if (userIds.length === 0) return [];
    const rows = await this.repo
      .createQueryBuilder('n')
      .select('n.user_id', 'user_id')
      .where('n.user_id IN (:...ids)', { ids: userIds })
      .andWhere('n.type = :type', { type })
      .andWhere('n.reference_id = :ref', { ref: referenceId })
      .andWhere('n.read = 0')
      .getRawMany<{ user_id: number }>();
    const alreadyNotified = new Set(rows.map((r) => Number(r.user_id)));
    return userIds.filter((id) => !alreadyNotified.has(id));
  }
}
