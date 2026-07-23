import { Injectable, Logger, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as config from 'config';
import axios from 'axios';

import { AudienceCampaign } from 'src/models/audience-campaign.entity';
import { EmailQueue } from 'src/models/email-queue.entity';
import { AudienceFiltersDto } from './dto/audience-filters.dto';
import { SendPushDto } from './dto/send-push.dto';
import { SendEmailDto } from './dto/send-email.dto';
import { NewsletterService } from 'src/controllers/newsletter/newsletter.service';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';

const EXPO_PUSH_URL = 'https://exp.host/--/api/v2/push/send';
const EXPO_BATCH_SIZE = 100;
const SEND_DELAY_MS = 250;

interface AudienceUser {
  id: number;
  email: string;
  name: string;
  device_token: string | null;
  marketing_consent: boolean;
  is_visible: boolean;
  last_login: Date | null;
  faculty_id: number | null;
  career_id: number | null;
  created_at: Date;
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

@Injectable()
export class AudiencesService {
  private readonly logger = new Logger(AudiencesService.name);

  constructor(
    @InjectRepository(AudienceCampaign)
    private readonly campaignRepo: Repository<AudienceCampaign>,
    @InjectRepository(EmailQueue)
    private readonly emailQueueRepo: Repository<EmailQueue>,
    private readonly userRepository: UserRepository,
    private readonly newsletterService: NewsletterService,
  ) {}

  // ─── Preview ────────────────────────────────────────────────────────────────

  async previewAudience(filters: AudienceFiltersDto): Promise<{ count: number; sample: { id: number; email: string; name: string }[] }> {
    const users = await this.resolveUsers(filters);
    const sample = users.slice(0, 5).map(u => ({ id: u.id, email: u.email, name: u.name }));
    return { count: users.length, sample };
  }

  // ─── Push ────────────────────────────────────────────────────────────────────

  async sendPush(dto: SendPushDto, sentBy: number): Promise<{
    dry_run: boolean;
    recipient_count: number;
    success_count: number;
    fail_count: number;
  }> {
    const filters: AudienceFiltersDto = { ...dto };
    // Push requires a device token — always force this filter
    filters.has_device_token = true;

    const users = await this.resolveUsers(filters);

    if (dto.dry_run) {
      this.logger.log(`[push dry_run] would send to ${users.length} users`);
      return { dry_run: true, recipient_count: users.length, success_count: 0, fail_count: 0 };
    }

    let successCount = 0;
    let failCount = 0;

    // Chunk into batches of EXPO_BATCH_SIZE
    for (let i = 0; i < users.length; i += EXPO_BATCH_SIZE) {
      const batch = users.slice(i, i + EXPO_BATCH_SIZE);
      const messages = batch.map(u => ({
        to: u.device_token,
        title: dto.title,
        body: dto.body,
        ...(dto.deep_link ? { data: { url: dto.deep_link } } : {}),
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
            failCount++;
            if (ticket?.details?.error === 'DeviceNotRegistered') {
              this.logger.warn(`DeviceNotRegistered for user ${user.id} — clearing device_token`);
              await this.userRepository.updateProfile(user.id, { device_token: null } as any);
            } else {
              this.logger.warn(`Push failed for user ${user.id}: ${ticket?.message}`);
            }
          } else {
            successCount++;
          }
        }
      } catch (e: any) {
        this.logger.error(`Expo batch failed: ${e?.message}`);
        failCount += batch.length;
      }

      if (i + EXPO_BATCH_SIZE < users.length) {
        await sleep(SEND_DELAY_MS);
      }
    }

    await this.campaignRepo.save(
      this.campaignRepo.create({
        channel: 'push',
        filters_json: JSON.stringify(dto),
        recipient_count: users.length,
        success_count: successCount,
        fail_count: failCount,
        sent_by: sentBy,
        dry_run: false,
      }),
    );

    return { dry_run: false, recipient_count: users.length, success_count: successCount, fail_count: failCount };
  }

  // ─── Email ───────────────────────────────────────────────────────────────────

  async sendEmail(dto: SendEmailDto, sentBy: number): Promise<{
    dry_run: boolean;
    recipient_count: number;
    sent_now: number;
    queued: number;
  }> {
    const filters: AudienceFiltersDto = { ...dto };

    // Promotional emails must only go to users with marketing consent
    if (dto.tipo === 'promocional') {
      filters.marketing_consent = true;
    }

    const users = await this.resolveUsers(filters);

    if (dto.dry_run) {
      this.logger.log(`[email dry_run] would send to ${users.length} users`);
      return { dry_run: true, recipient_count: users.length, sent_now: 0, queued: 0 };
    }

    const dailyLimit: number = config.has('brevo.dailyLimit') ? (config.get('brevo.dailyLimit') as number) : 300;
    const firstBatch = users.slice(0, dailyLimit);
    const remainder = users.slice(dailyLimit);

    let sentNow = 0;
    let failNow = 0;

    for (const user of firstBatch) {
      try {
        const unsubUrl = this.newsletterService.buildUnsubscribeUrl(user.email);
        const optInUrl = this.newsletterService.buildOptInUrl(user.email);
        const personalizedHtml = this.newsletterService.injectConsentLinks(dto.html_content, unsubUrl, optInUrl, dto.tipo);
        await this.newsletterService.sendEmail(user.email, user.name, dto.subject, personalizedHtml);
        sentNow++;
      } catch (e: any) {
        this.logger.warn(`Email failed for user ${user.id}: ${e?.message}`);
        failNow++;
      }

      if (firstBatch.indexOf(user) < firstBatch.length - 1) {
        await sleep(SEND_DELAY_MS);
      }
    }

    // Queue remainder
    if (remainder.length > 0) {
      const recipients = remainder.map(u => ({ userId: u.id, email: u.email, name: u.name }));
      await this.emailQueueRepo.save(
        this.emailQueueRepo.create({
          subject: dto.subject,
          html_content: dto.html_content,
          tipo: dto.tipo,
          remaining_recipients: JSON.stringify(recipients),
          batch_size: dailyLimit,
          status: 'pending',
          created_by: sentBy,
        }),
      );
    }

    await this.campaignRepo.save(
      this.campaignRepo.create({
        channel: 'email',
        tipo: dto.tipo,
        filters_json: JSON.stringify(dto),
        recipient_count: users.length,
        success_count: sentNow,
        fail_count: failNow,
        sent_by: sentBy,
        dry_run: false,
      }),
    );

    return { dry_run: false, recipient_count: users.length, sent_now: sentNow, queued: remainder.length };
  }

  // ─── Email queue purge ───────────────────────────────────────────────────────

  async purgeEmailQueue(): Promise<{ deleted: number }> {
    const result = await this.emailQueueRepo.manager.query(
      `DELETE FROM email_queue WHERE status = 'pending'`,
    );
    const deleted = result?.affectedRows ?? result?.[0]?.affectedRows ?? 0;
    this.logger.warn(`purgeEmailQueue: deleted ${deleted} pending job(s)`);
    return { deleted };
  }

  // ─── Email queue processor ───────────────────────────────────────────────────

  async processEmailQueue(): Promise<void> {
    const pendingJobs = await this.emailQueueRepo.find({ where: { status: 'pending' } });
    if (pendingJobs.length === 0) return;

    const dailyLimit: number = config.has('brevo.dailyLimit') ? (config.get('brevo.dailyLimit') as number) : 300;
    let remainingBudget = dailyLimit;

    for (const job of pendingJobs) {
      if (remainingBudget <= 0) break;

      let recipients: { userId: number; email: string; name: string }[];
      try {
        recipients = JSON.parse(job.remaining_recipients);
      } catch {
        this.logger.error(`Email queue job ${job.id}: invalid remaining_recipients JSON`);
        await this.emailQueueRepo.update(job.id, { status: 'failed' });
        continue;
      }

      const batch = recipients.slice(0, remainingBudget);
      const newRemaining = recipients.slice(remainingBudget);

      let sentInBatch = 0;

      for (const recipient of batch) {
        try {
          const unsubUrl = this.newsletterService.buildUnsubscribeUrl(recipient.email);
          const optInUrl = this.newsletterService.buildOptInUrl(recipient.email);
          const personalizedHtml = this.newsletterService.injectConsentLinks(job.html_content, unsubUrl, optInUrl, job.tipo);
          await this.newsletterService.sendEmail(recipient.email, recipient.name, job.subject, personalizedHtml);
          sentInBatch++;
        } catch (e: any) {
          this.logger.warn(`Email queue job ${job.id}, recipient ${recipient.email}: ${e?.message}`);
        }

        if (batch.indexOf(recipient) < batch.length - 1) {
          await sleep(SEND_DELAY_MS);
        }
      }

      remainingBudget -= sentInBatch;

      if (newRemaining.length === 0) {
        await this.emailQueueRepo.update(job.id, { status: 'completed', remaining_recipients: '[]' });
        this.logger.log(`Email queue job ${job.id} completed`);
      } else {
        await this.emailQueueRepo.update(job.id, {
          remaining_recipients: JSON.stringify(newRemaining),
        });
        this.logger.log(`Email queue job ${job.id}: sent ${sentInBatch}, ${newRemaining.length} remaining`);
      }
    }
  }

  // ─── Audience resolution ─────────────────────────────────────────────────────

  async resolveUsers(filters: AudienceFiltersDto): Promise<AudienceUser[]> {
    const conditions: string[] = ['u.active = 1'];
    const params: any[] = [];

    if (filters.faculty_id && filters.faculty_id.length > 0) {
      conditions.push(`u.faculty_id IN (${filters.faculty_id.map(() => '?').join(',')})`);
      params.push(...filters.faculty_id);
    }

    if (filters.career_id && filters.career_id.length > 0) {
      conditions.push(`u.career_id IN (${filters.career_id.map(() => '?').join(',')})`);
      params.push(...filters.career_id);
    }

    if (filters.days_since_last_login_min !== undefined) {
      conditions.push(`u.last_login <= DATE_SUB(NOW(), INTERVAL ? DAY)`);
      params.push(filters.days_since_last_login_min);
    }

    if (filters.days_since_last_login_max !== undefined) {
      conditions.push(`u.last_login >= DATE_SUB(NOW(), INTERVAL ? DAY)`);
      params.push(filters.days_since_last_login_max);
    }

    if (filters.marketing_consent !== undefined) {
      conditions.push(`u.marketing_consent = ?`);
      params.push(filters.marketing_consent ? 1 : 0);
    }

    if (filters.has_device_token === true) {
      conditions.push(`u.device_token IS NOT NULL AND u.device_token != ''`);
    } else if (filters.has_device_token === false) {
      conditions.push(`(u.device_token IS NULL OR u.device_token = '')`);
    }

    if (filters.is_visible !== undefined) {
      conditions.push(`u.is_visible = ?`);
      params.push(filters.is_visible ? 1 : 0);
    }

    if (filters.created_at_from) {
      conditions.push(`u.created_at >= ?`);
      params.push(filters.created_at_from);
    }

    if (filters.created_at_to) {
      conditions.push(`u.created_at <= ?`);
      params.push(filters.created_at_to);
    }

    if (filters.email_in && filters.email_in.length > 0) {
      conditions.push(`u.email IN (${filters.email_in.map(() => '?').join(',')})`);
      params.push(...filters.email_in);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const rows: AudienceUser[] = await this.campaignRepo.manager.query(
      `SELECT u.id, u.email, COALESCE(u.name, '') AS name,
              u.device_token, u.marketing_consent, u.is_visible,
              u.last_login, u.faculty_id, u.career_id, u.created_at
       FROM users u
       ${where}
       ORDER BY u.id ASC`,
      params,
    );

    return rows;
  }
}
