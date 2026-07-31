import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cron } from '@nestjs/schedule';
import axios from 'axios';

import { AcademicEvent } from 'src/models/academicEvent.entity';
import { NotificationLog } from 'src/models/notificationLog.entity';

const EXPO_PUSH_URL = 'https://exp.host/--/api/v2/push/send';
const EXPO_BATCH_SIZE = 100;
const SEND_DELAY_MS = 250;

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

function isStartEvent(e: AcademicEvent): boolean {
  return (
    e.event_type === 'classes_start' ||
    (e.event_type === 'classes' && /inicio|comienzo/i.test(e.title))
  );
}

function isEndEvent(e: AcademicEvent): boolean {
  return (
    e.event_type === 'classes_end' ||
    (e.event_type === 'classes' && /fin|finalización/i.test(e.title))
  );
}

export interface TriggerResult {
  dry_run: boolean;
  events_checked: number;
  pushes_sent: number;
  pushes_skipped_dedup: number;
  details: {
    event_id: number;
    event_title: string;
    kind: 'start' | 'end';
    recipient_count: number;
    success: number;
    fail: number;
  }[];
}

@Injectable()
export class AcademicPushService {
  private readonly logger = new Logger(AcademicPushService.name);

  constructor(
    @InjectRepository(AcademicEvent)
    private readonly eventRepo: Repository<AcademicEvent>,
    @InjectRepository(NotificationLog)
    private readonly logRepo: Repository<NotificationLog>,
  ) {}

  // ─── Daily cron at 09:00 UTC ─────────────────────────────────────────────────

  @Cron('0 9 * * *')
  async handleDailyCron() {
    this.logger.log('Academic push cron: starting');
    try {
      const result = await this.triggerForDate(new Date(), false);
      this.logger.log(
        `Academic push cron done: ${result.pushes_sent} sent, ${result.pushes_skipped_dedup} deduped`,
      );
    } catch (e: any) {
      this.logger.error(`Academic push cron failed: ${e?.message}`);
    }
  }

  // ─── Core logic (used by cron and by admin endpoint) ─────────────────────────

  async triggerForDate(date: Date, dryRun: boolean, overrideEventId?: number): Promise<TriggerResult> {
    const today = date.toISOString().slice(0, 10); // YYYY-MM-DD

    const testUserId = process.env.PUSH_TEST_USER_ID
      ? parseInt(process.env.PUSH_TEST_USER_ID, 10)
      : null;

    // Find today's events (or a specific one)
    let events: AcademicEvent[];
    if (overrideEventId) {
      const ev = await this.eventRepo.findOne(overrideEventId);
      events = ev ? [ev] : [];
    } else {
      events = await this.eventRepo
        .createQueryBuilder('e')
        .where('e.start_date = :today OR e.end_date = :today', { today })
        .getMany();
    }

    const result: TriggerResult = {
      dry_run: dryRun,
      events_checked: events.length,
      pushes_sent: 0,
      pushes_skipped_dedup: 0,
      details: [],
    };

    const em = this.eventRepo.manager;

    for (const event of events) {
      const isStart = isStartEvent(event);
      const isEnd = isEndEvent(event);
      if (!isStart && !isEnd) continue;

      const kind: 'start' | 'end' = isStart ? 'start' : 'end';
      const { title, body, navData } = this.buildMessage(kind);

      // Resolve recipients
      let users: { id: number; device_token: string }[];
      if (testUserId) {
        users = await em.query(
          `SELECT id, device_token FROM users WHERE id = ? AND device_token IS NOT NULL AND device_token != '' AND active = 1`,
          [testUserId],
        );
        if (users.length === 0) {
          this.logger.warn(`PUSH_TEST_USER_ID=${testUserId} has no device_token or is inactive`);
        } else {
          this.logger.log(
            `[TEST MODE] PUSH_TEST_USER_ID=${testUserId}; real audience would be faculty ${event.faculty_id}`,
          );
        }
      } else if (kind === 'start') {
        users = await em.query(
          `SELECT id, device_token FROM users
           WHERE faculty_id = ? AND device_token IS NOT NULL AND device_token != '' AND active = 1`,
          [event.faculty_id],
        );
      } else {
        // end: only users with at least one in_progress subject in this faculty
        users = await em.query(
          `SELECT DISTINCT u.id, u.device_token
           FROM users u
           INNER JOIN user_subject us ON us.user_id = u.id
           INNER JOIN subjects s ON s.id = us.subject_id
           WHERE u.faculty_id = ? AND us.status = 'in_progress'
             AND u.device_token IS NOT NULL AND u.device_token != ''
             AND u.active = 1`,
          [event.faculty_id],
        );
      }

      // Dedup: exclude users who already got this push
      const alreadySent: { user_id: number }[] = await em.query(
        `SELECT user_id FROM notification_log WHERE type = 'academic_push' AND reference_id = ?`,
        [event.id],
      );
      const alreadySentIds = new Set(alreadySent.map((r) => r.user_id));

      const newUsers = users.filter((u) => !alreadySentIds.has(u.id));
      result.pushes_skipped_dedup += users.length - newUsers.length;

      const detail = {
        event_id: event.id,
        event_title: event.title,
        kind,
        recipient_count: newUsers.length,
        success: 0,
        fail: 0,
      };
      result.details.push(detail);

      if (dryRun) {
        this.logger.log(
          `[dry_run] event ${event.id} (${kind}): would send to ${newUsers.length} users (${users.length - newUsers.length} deduped)`,
        );
        continue;
      }

      if (newUsers.length === 0) continue;

      // Send in batches
      for (let i = 0; i < newUsers.length; i += EXPO_BATCH_SIZE) {
        const batch = newUsers.slice(i, i + EXPO_BATCH_SIZE);
        const messages = batch.map((u) => ({
          to: u.device_token,
          title,
          body,
          data: navData,
        }));

        try {
          const response = await axios.post(EXPO_PUSH_URL, messages, {
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            timeout: 30000,
          });

          const tickets: any[] = response.data?.data ?? [];

          for (let j = 0; j < tickets.length; j++) {
            const ticket = tickets[j];
            const user = batch[j];

            if (ticket?.status === 'error') {
              detail.fail++;
              if (ticket?.details?.error === 'DeviceNotRegistered') {
                await em.query(`UPDATE users SET device_token = NULL WHERE id = ?`, [user.id]);
              }
            } else {
              detail.success++;
              result.pushes_sent++;
              await this.logRepo.save(
                this.logRepo.create({
                  user_id: user.id,
                  type: 'academic_push',
                  reference_id: event.id,
                  was_push: 1,
                } as any),
              );
            }
          }
        } catch (e: any) {
          this.logger.error(`Expo batch failed for event ${event.id}: ${e?.message}`);
          detail.fail += batch.length;
        }

        if (i + EXPO_BATCH_SIZE < newUsers.length) {
          await sleep(SEND_DELAY_MS);
        }
      }
    }

    return result;
  }

  // ─── Message copy ─────────────────────────────────────────────────────────────

  private buildMessage(kind: 'start' | 'end'): { title: string; body: string; navData: object } {
    if (kind === 'start') {
      return {
        title: 'Arrancó el cuatrimestre 📚',
        body: 'Marcá qué estás cursando para conectar con tus compañeros.',
        navData: { screen: 'CursandoOnboarding', params: { mode: 'refresh' } },
      };
    }
    return {
      title: '¿Cómo te fue este cuatrimestre?',
      body: 'Cargá tus notas y dejá tu opinión de las materias que cursaste.',
      navData: { screen: 'BulkGrade', params: {} },
    };
  }
}
