import { Inject, Injectable, Logger } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import { Repository, Between } from "typeorm";

import { AcademicEvent } from "src/models/academicEvent.entity";
import { UserEvent } from "src/models/userEvent.entity";

import { NotificationService } from "./notification.service";

function offsetISO(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function tomorrowISO(): string {
  return offsetISO(1);
}

@Injectable()
export class NotificationCronService {
  private readonly logger = new Logger(NotificationCronService.name);

  constructor(
    @Inject("ACADEMIC_EVENT_REPOSITORY")
    private readonly academicEventRepo: Repository<AcademicEvent>,
    @Inject("USER_EVENT_REPOSITORY")
    private readonly userEventRepo: Repository<UserEvent>,
    private readonly notifications: NotificationService,
  ) {}

  /**
   * 12:00 UTC = 09:00 America/Argentina/Buenos_Aires (UTC-3, no DST).
   * For every academic_event whose start_date is tomorrow, push to all
   * active users in that faculty.
   */
  @Cron("0 12 * * *")
  async dailyAcademicEvents() {
    const target = tomorrowISO();
    this.logger.log(`Academic cron running for date=${target}`);
    let events: AcademicEvent[] = [];
    try {
      events = await this.academicEventRepo.find({
        where: { start_date: target },
      });
    } catch (e) {
      this.logger.error(`fetch academic events failed: ${(e as Error).message}`);
      return;
    }

    for (const ev of events) {
      try {
        const userIds = await this.notifications.getUsersInFaculty(ev.faculty_id);
        if (userIds.length === 0) continue;
        const title = `Mañana: ${ev.title}`;
        const body = ev.description ?? "Mirá tu calendario";
        await this.notifications.sendMany(
          userIds,
          title,
          body,
          "academic",
          ev.id,
          "auto",
        );
        this.logger.log(
          `academic notify: event=${ev.id} faculty=${ev.faculty_id} users=${userIds.length}`,
        );
      } catch (e) {
        this.logger.error(
          `academic notify failed for event ${ev.id}: ${(e as Error).message}`,
        );
      }
    }
  }

  /**
   * 13:00 UTC = 10:00 AR. Inscription reminders 3 days before.
   * Matches events with event_type "inscription" whose start_date is in 3 days.
   */
  @Cron("0 13 * * *")
  async inscriptionReminder() {
    const target = offsetISO(3);
    this.logger.log(`Inscription reminder cron for date=${target}`);
    let events: AcademicEvent[] = [];
    try {
      events = await this.academicEventRepo.find({
        where: { start_date: target, event_type: "inscription" },
      });
    } catch (e) {
      this.logger.error(`fetch inscription events failed: ${(e as Error).message}`);
      return;
    }

    for (const ev of events) {
      try {
        const userIds = await this.notifications.getUsersInFaculty(ev.faculty_id);
        if (userIds.length === 0) continue;
        await this.notifications.sendMany(
          userIds,
          `Inscripción en 3 días`,
          `${ev.title} — ${target.slice(5).replace("-", "/")}`,
          "academic",
          ev.id,
          "auto",
        );
        this.logger.log(
          `inscription reminder: event=${ev.id} faculty=${ev.faculty_id} users=${userIds.length}`,
        );
      } catch (e) {
        this.logger.error(
          `inscription reminder failed for event ${ev.id}: ${(e as Error).message}`,
        );
      }
    }
  }

  /**
   * 11:00 UTC = 08:00 America/Argentina/Buenos_Aires.
   * For each user_event whose event_date is tomorrow, send a push to that
   * user (subject to the weekly cap).
   */
  @Cron("0 11 * * *")
  async dailyPersonalEvents() {
    const target = tomorrowISO();
    this.logger.log(`Personal cron running for date=${target}`);
    let events: UserEvent[] = [];
    try {
      events = await this.userEventRepo.find({
        where: { event_date: target },
      });
    } catch (e) {
      this.logger.error(`fetch user events failed: ${(e as Error).message}`);
      return;
    }

    for (const ev of events) {
      try {
        const title = `Mañana: ${ev.title}`;
        const body = ev.notes ?? "Tenés un evento personal mañana";
        await this.notifications.sendOne({
          userId: ev.user_id,
          title,
          body,
          type: "personal",
          referenceId: ev.id,
          mode: "auto",
        });
      } catch (e) {
        this.logger.error(
          `personal notify failed for event ${ev.id}: ${(e as Error).message}`,
        );
      }
    }
  }
}
