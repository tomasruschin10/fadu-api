import { Inject, Injectable, Logger } from "@nestjs/common";
import { Repository } from "typeorm";
import Expo, {
  ExpoPushMessage,
  ExpoPushTicket,
} from "expo-server-sdk";

import { User } from "src/models/user.entity";
import { UserSubject } from "src/models/userSubject.entity";
import { InAppNotificationType } from "src/models/inAppNotification.entity";

import { WeeklyPushLogRepository } from "src/modules/database/repositories/weeklyPushLogRepository.service";
import { NotificationLogRepository } from "src/modules/database/repositories/notificationLogRepository.service";
import { InAppNotificationRepository } from "src/modules/database/repositories/inAppNotificationRepository.service";

type DeliveryMode = "auto" | "in_app_only" | "force_push";

export type NotificationInput = {
  userId: number;
  title: string;
  body: string;
  type: InAppNotificationType;
  referenceId?: number | null;
  /** Defaults to "auto": push only if weekly cap allows; else in-app only. */
  mode?: DeliveryMode;
};

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);
  private readonly expo = new Expo();

  constructor(
    @Inject("USER_REPOSITORY")
    private readonly userRepo: Repository<User>,
    @Inject("USER_SUBJECT_REPOSITORY")
    private readonly userSubjectRepo: Repository<UserSubject>,
    private readonly weeklyLog: WeeklyPushLogRepository,
    private readonly notifLog: NotificationLogRepository,
    private readonly inApp: InAppNotificationRepository,
  ) {}

  /**
   * Send a notification respecting the rules:
   * - Always create the in-app row
   * - Send push only if mode allows AND user has a valid Expo token
   * - "auto" honors the weekly cap (1/week). "force_push" bypasses the cap.
   */
  async sendOne(input: NotificationInput): Promise<{
    pushed: boolean;
    inApp: boolean;
  }> {
    const mode: DeliveryMode = input.mode ?? "auto";

    await this.inApp.create(
      input.userId,
      input.title,
      input.body,
      input.type,
      input.referenceId ?? null,
    );

    let pushed = false;
    if (mode !== "in_app_only") {
      pushed = await this.maybePush(input, mode === "force_push");
    }

    await this.notifLog.create(
      input.userId,
      input.type,
      input.referenceId ?? null,
      pushed,
    );

    return { pushed, inApp: true };
  }

  /**
   * Bulk-send the same notification to many users. Each user gets an in-app
   * row; pushes are filtered through the weekly cap individually.
   */
  async sendMany(
    userIds: number[],
    title: string,
    body: string,
    type: InAppNotificationType,
    referenceId: number | null,
    mode: DeliveryMode = "auto",
  ) {
    if (userIds.length === 0) return { pushed: 0, inApp: 0 };

    await this.inApp.createMany(userIds, title, body, type, referenceId);

    let pushedCount = 0;
    if (mode !== "in_app_only") {
      const tokensByUser = await this.fetchTokensFor(userIds);
      const messages: ExpoPushMessage[] = [];
      const usersToCharge: number[] = [];
      for (const uid of userIds) {
        const token = tokensByUser.get(uid);
        if (!token || !Expo.isExpoPushToken(token)) continue;
        if (mode !== "force_push") {
          const allowed = await this.allowedThisWeek(uid);
          if (!allowed) continue;
        }
        messages.push({
          to: token,
          title,
          body,
          sound: "default",
          data: { type, reference_id: referenceId },
        });
        usersToCharge.push(uid);
      }
      pushedCount = await this.dispatch(messages);
      if (mode !== "force_push") {
        const week = WeeklyPushLogRepository.mondayOfWeek();
        for (const uid of usersToCharge) {
          await this.weeklyLog.increment(uid, week);
        }
      }
    }

    // Best-effort log entries; chunked to keep the loop bounded.
    for (const uid of userIds) {
      await this.notifLog.create(uid, type, referenceId, false);
    }

    return { pushed: pushedCount, inApp: userIds.length };
  }

  // ---------- helpers --------------------------------------------------

  async getUsersInProgressForSubject(subjectId: number): Promise<number[]> {
    const rows = await this.userSubjectRepo
      .createQueryBuilder("us")
      .select("us.user_id", "user_id")
      .where("us.subject_id = :subjectId", { subjectId })
      .andWhere("us.status = :status", { status: "in_progress" })
      .getRawMany<{ user_id: number }>();
    return rows.map((r) => r.user_id);
  }

  async getUsersInFaculty(facultyId: number): Promise<number[]> {
    const rows = await this.userRepo
      .createQueryBuilder("u")
      .select("u.id", "id")
      .where("u.faculty_id = :facultyId", { facultyId })
      .andWhere("u.active = 1")
      .getRawMany<{ id: number }>();
    return rows.map((r) => r.id);
  }

  async getUsersInCareer(careerId: number): Promise<number[]> {
    const rows = await this.userRepo
      .createQueryBuilder("u")
      .select("u.id", "id")
      .where("u.career_id = :careerId", { careerId })
      .andWhere("u.active = 1")
      .getRawMany<{ id: number }>();
    return rows.map((r) => r.id);
  }

  /**
   * From userIds, returns only those who do NOT have an unread in-app
   * notification of the given type+referenceId. Used to deduplicate burst
   * notifications (e.g. chat: only first message notifies until user reads).
   */
  async filterUsersWithoutUnread(
    userIds: number[],
    type: InAppNotificationType,
    referenceId: number,
  ): Promise<number[]> {
    return this.inApp.filterUsersWithoutUnread(userIds, type, referenceId);
  }

  async getAllActiveUserIds(): Promise<number[]> {
    const rows = await this.userRepo
      .createQueryBuilder("u")
      .select("u.id", "id")
      .where("u.active = 1")
      .getRawMany<{ id: number }>();
    return rows.map((r) => r.id);
  }

  // ---------- internals ------------------------------------------------

  private async maybePush(
    input: NotificationInput,
    bypassCap: boolean,
  ): Promise<boolean> {
    const tokensByUser = await this.fetchTokensFor([input.userId]);
    const token = tokensByUser.get(input.userId);
    if (!token || !Expo.isExpoPushToken(token)) return false;

    if (!bypassCap) {
      const allowed = await this.allowedThisWeek(input.userId);
      if (!allowed) return false;
    }

    const sent = await this.dispatch([
      {
        to: token,
        title: input.title,
        body: input.body,
        sound: "default",
        data: {
          type: input.type,
          reference_id: input.referenceId ?? null,
        },
      },
    ]);

    if (sent > 0 && !bypassCap) {
      const week = WeeklyPushLogRepository.mondayOfWeek();
      await this.weeklyLog.increment(input.userId, week);
    }
    return sent > 0;
  }

  private async allowedThisWeek(userId: number): Promise<boolean> {
    const week = WeeklyPushLogRepository.mondayOfWeek();
    const count = await this.weeklyLog.getCount(userId, week);
    return count < 1;
  }

  private async fetchTokensFor(
    userIds: number[],
  ): Promise<Map<number, string | null>> {
    if (userIds.length === 0) return new Map();
    const rows = await this.userRepo
      .createQueryBuilder("u")
      .select(["u.id AS id", "u.device_token AS device_token"])
      .where("u.id IN (:...ids)", { ids: userIds })
      .getRawMany<{ id: number; device_token: string | null }>();
    const map = new Map<number, string | null>();
    for (const r of rows) map.set(r.id, r.device_token);
    return map;
  }

  private async dispatch(messages: ExpoPushMessage[]): Promise<number> {
    if (messages.length === 0) return 0;
    let okCount = 0;
    const chunks = this.expo.chunkPushNotifications(messages);
    for (const chunk of chunks) {
      try {
        const tickets: ExpoPushTicket[] =
          await this.expo.sendPushNotificationsAsync(chunk);
        for (const t of tickets) {
          if ((t as any).status === "ok") okCount++;
          else this.logger.warn(`expo ticket error: ${JSON.stringify(t)}`);
        }
      } catch (e) {
        this.logger.error(`expo dispatch failed: ${(e as Error).message}`);
      }
    }
    return okCount;
  }
}
