import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as config from 'config';
import axios from 'axios';

import { AutomatedCampaign } from 'src/models/automated-campaign.entity';
import { CampaignSend } from 'src/models/campaign-send.entity';
import { AudienceCampaign } from 'src/models/audience-campaign.entity';
import { NewsletterService } from 'src/controllers/newsletter/newsletter.service';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { UpdateCampaignDto } from './dto/update-campaign.dto';

const EXPO_PUSH_URL = 'https://exp.host/--/api/v2/push/send';
const EXPO_BATCH_SIZE = 100;
const SEND_DELAY_MS = 250;

function sleep(ms: number) { return new Promise(r => setTimeout(r, ms)); }

function getDailyLimit(): number {
  return config.has('brevo.dailyLimit') ? (config.get('brevo.dailyLimit') as number) : 300;
}

interface EligibleUser {
  id: number;
  email: string;
  name: string;
  device_token: string | null;
}

@Injectable()
export class AutomatedCampaignsService {
  private readonly logger = new Logger(AutomatedCampaignsService.name);

  constructor(
    @InjectRepository(AutomatedCampaign)
    private readonly campaignRepo: Repository<AutomatedCampaign>,
    @InjectRepository(CampaignSend)
    private readonly sendRepo: Repository<CampaignSend>,
    @InjectRepository(AudienceCampaign)
    private readonly audienceCampaignRepo: Repository<AudienceCampaign>,
    private readonly newsletterService: NewsletterService,
  ) {}

  // ─── CRUD ────────────────────────────────────────────────────────────────────

  findAll(): Promise<AutomatedCampaign[]> {
    return this.campaignRepo.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number): Promise<AutomatedCampaign> {
    const c = await this.campaignRepo.findOne({ where: { id } });
    if (!c) throw new NotFoundException(`Campaign ${id} not found`);
    return c;
  }

  async create(dto: CreateCampaignDto): Promise<AutomatedCampaign> {
    const entity = this.campaignRepo.create({
      ...dto,
      extra_filters: dto.extra_filters ? JSON.stringify(dto.extra_filters) : null,
    });
    return this.campaignRepo.save(entity);
  }

  async update(id: number, dto: UpdateCampaignDto): Promise<AutomatedCampaign> {
    const existing = await this.findOne(id);
    const patch: Partial<AutomatedCampaign> = { ...dto } as any;
    if (dto.extra_filters !== undefined) {
      patch.extra_filters = dto.extra_filters ? JSON.stringify(dto.extra_filters) : null;
    }
    await this.campaignRepo.save({ ...existing, ...patch });
    return this.findOne(id);
  }

  async remove(id: number): Promise<{ message: string }> {
    await this.findOne(id);
    await this.campaignRepo.delete(id);
    return { message: `Campaign ${id} deleted` };
  }

  // ─── Preview ─────────────────────────────────────────────────────────────────

  async preview(id: number): Promise<{
    eligible_push: number;
    eligible_email: number;
    already_sent_push: number;
    already_sent_email: number;
    rate_limited_push: number;
    rate_limited_email: number;
    would_send_push: number;
    would_send_email: number;
  }> {
    const campaign = await this.findOne(id);

    if (!this.shouldRunToday(campaign)) {
      return {
        eligible_push: 0, eligible_email: 0,
        already_sent_push: 0, already_sent_email: 0,
        rate_limited_push: 0, rate_limited_email: 0,
        would_send_push: 0, would_send_email: 0,
      };
    }

    const channels = this.getChannels(campaign);
    const result: any = {};

    for (const channel of channels) {
      const { eligible, alreadySent, rateLimited, wouldSend } = await this.getEligibleStats(campaign, channel);
      result[`eligible_${channel}`] = eligible;
      result[`already_sent_${channel}`] = alreadySent;
      result[`rate_limited_${channel}`] = rateLimited;
      result[`would_send_${channel}`] = wouldSend;
    }

    // Fill missing channel keys with 0
    for (const ch of ['push', 'email'] as const) {
      for (const k of ['eligible', 'already_sent', 'rate_limited', 'would_send']) {
        if (result[`${k}_${ch}`] === undefined) result[`${k}_${ch}`] = 0;
      }
    }

    return result;
  }

  // ─── Manual trigger ───────────────────────────────────────────────────────────

  async trigger(id: number): Promise<{ push?: any; email?: any }> {
    const campaign = await this.findOne(id);
    return this.executeCampaign(campaign, getDailyLimit());
  }

  // ─── Cron entry point ─────────────────────────────────────────────────────────

  async runDailyCron(): Promise<void> {
    const campaigns = await this.campaignRepo.find({
      where: { active: true },
    });

    // Calculate remaining email budget across ALL senders today
    let remainingEmailBudget = getDailyLimit() - (await this.getEmailBudgetUsedToday());
    this.logger.log(`Daily cron: ${campaigns.length} active campaigns, email budget remaining: ${remainingEmailBudget}`);

    for (const campaign of campaigns) {
      if (campaign.trigger_type === 'manual') continue;
      if (!this.shouldRunToday(campaign)) continue;

      this.logger.log(`Processing campaign #${campaign.id} "${campaign.name}"`);
      try {
        const result = await this.executeCampaign(campaign, remainingEmailBudget);

        // Deduct emails sent from budget
        const emailSent = (result.email?.success_count ?? 0) + (result.email?.queued ?? 0);
        remainingEmailBudget = Math.max(0, remainingEmailBudget - emailSent);

        // Deactivate fixed_date campaigns after execution
        if (campaign.trigger_type === 'fixed_date') {
          await this.campaignRepo.update(campaign.id, { active: false });
          this.logger.log(`Campaign #${campaign.id} deactivated (fixed_date executed)`);
        }
      } catch (e: any) {
        this.logger.error(`Campaign #${campaign.id} failed: ${e?.message}`);
      }
    }
  }

  // ─── Core execution ───────────────────────────────────────────────────────────

  private async executeCampaign(
    campaign: AutomatedCampaign,
    emailBudget: number,
  ): Promise<{ push?: any; email?: any }> {
    const channels = this.getChannels(campaign);
    const results: { push?: any; email?: any } = {};

    for (const channel of channels) {
      const users = await this.getEligibleUsers(campaign, channel);
      if (users.length === 0) {
        this.logger.log(`Campaign #${campaign.id} channel=${channel}: 0 eligible users`);
        continue;
      }

      if (channel === 'push') {
        results.push = await this.sendPushToCampaignUsers(campaign, users);
      } else {
        results.email = await this.sendEmailToCampaignUsers(campaign, users, emailBudget);
        emailBudget = Math.max(0, emailBudget - (results.email.success_count ?? 0));
      }
    }

    return results;
  }

  // ─── Push sending ─────────────────────────────────────────────────────────────

  private async sendPushToCampaignUsers(campaign: AutomatedCampaign, users: EligibleUser[]) {
    let successCount = 0;
    let failCount = 0;
    const sent: CampaignSend[] = [];

    for (let i = 0; i < users.length; i += EXPO_BATCH_SIZE) {
      const batch = users.slice(i, i + EXPO_BATCH_SIZE);
      const messages = batch.map(u => ({
        to: u.device_token,
        title: campaign.push_title,
        body: campaign.push_body,
        ...(campaign.push_deep_link ? { data: { url: campaign.push_deep_link } } : {}),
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
              this.logger.warn(`DeviceNotRegistered for user ${user.id} — clearing token`);
              await this.campaignRepo.manager.query(
                `UPDATE users SET device_token = NULL WHERE id = ?`, [user.id],
              );
            }
          } else {
            successCount++;
            sent.push(this.sendRepo.create({ campaign_id: campaign.id, user_id: user.id, channel: 'push' }));
          }
        }
      } catch (e: any) {
        this.logger.error(`Expo batch failed: ${e?.message}`);
        failCount += batch.length;
      }

      if (i + EXPO_BATCH_SIZE < users.length) await sleep(SEND_DELAY_MS);
    }

    if (sent.length > 0) {
      await this.sendRepo.save(sent).catch(() => {
        // Individual inserts as fallback if bulk fails (e.g. duplicate)
        return Promise.allSettled(sent.map(s => this.sendRepo.save(s)));
      });
    }

    await this.logAudienceCampaign(campaign, 'push', users.length, successCount, failCount);
    return { recipient_count: users.length, success_count: successCount, fail_count: failCount };
  }

  // ─── Email sending ────────────────────────────────────────────────────────────

  private async sendEmailToCampaignUsers(
    campaign: AutomatedCampaign,
    users: EligibleUser[],
    budget: number,
  ) {
    const firstBatch = users.slice(0, budget);
    const remainder = users.slice(budget);
    let successCount = 0;
    let failCount = 0;
    const sent: CampaignSend[] = [];

    for (const user of firstBatch) {
      try {
        const unsubUrl = this.newsletterService.buildUnsubscribeUrl(user.email);
        const optInUrl = this.newsletterService.buildOptInUrl(user.email);
        const html = this.newsletterService.injectConsentLinks(
          campaign.email_html, unsubUrl, optInUrl, campaign.tipo,
        );
        await this.newsletterService.sendEmail(user.email, user.name, campaign.email_subject, html);
        successCount++;
        sent.push(this.sendRepo.create({ campaign_id: campaign.id, user_id: user.id, channel: 'email' }));
      } catch (e: any) {
        this.logger.warn(`Email failed for user ${user.id}: ${e?.message}`);
        failCount++;
      }
      if (firstBatch.indexOf(user) < firstBatch.length - 1) await sleep(SEND_DELAY_MS);
    }

    if (sent.length > 0) {
      await this.sendRepo.save(sent).catch(() =>
        Promise.allSettled(sent.map(s => this.sendRepo.save(s))),
      );
    }

    // Queue remainder
    if (remainder.length > 0) {
      const recipients = remainder.map(u => ({ userId: u.id, email: u.email, name: u.name }));
      const dailyLimit = getDailyLimit();
      await this.campaignRepo.manager.query(
        `INSERT INTO email_queue (subject, html_content, tipo, remaining_recipients, batch_size, status, created_by)
         VALUES (?, ?, ?, ?, ?, 'pending', NULL)`,
        [campaign.email_subject, campaign.email_html, campaign.tipo, JSON.stringify(recipients), dailyLimit],
      );
      // Mark remainder as "sent" in campaign_sends to prevent re-targeting on next cron run
      const queuedSends = remainder.map(u =>
        this.sendRepo.create({ campaign_id: campaign.id, user_id: u.id, channel: 'email' }),
      );
      await this.sendRepo.save(queuedSends).catch(() =>
        Promise.allSettled(queuedSends.map(s => this.sendRepo.save(s))),
      );
    }

    await this.logAudienceCampaign(campaign, 'email', users.length, successCount, failCount);
    return { recipient_count: users.length, success_count: successCount, fail_count: failCount, queued: remainder.length };
  }

  // ─── Audience resolution ──────────────────────────────────────────────────────

  private async getEligibleUsers(campaign: AutomatedCampaign, channel: 'push' | 'email'): Promise<EligibleUser[]> {
    const { sql, params } = this.buildQuery(campaign, channel, false);
    return this.campaignRepo.manager.query(sql, params);
  }

  private async getEligibleStats(campaign: AutomatedCampaign, channel: 'push' | 'email') {
    // Total matching audience (no exclusions)
    const { sql: sqlAll, params: paramsAll } = this.buildQuery(campaign, channel, true);
    const allRows: EligibleUser[] = await this.campaignRepo.manager.query(sqlAll, paramsAll);
    const eligible = allRows.length;

    // With exclusions
    const { sql, params } = this.buildQuery(campaign, channel, false);
    const eligible_after: EligibleUser[] = await this.campaignRepo.manager.query(sql, params);
    const wouldSend = eligible_after.length;

    // Sent count
    const [sentRow] = await this.campaignRepo.manager.query(
      `SELECT COUNT(DISTINCT user_id) as cnt FROM campaign_sends WHERE campaign_id = ? AND channel = ?`,
      [campaign.id, channel],
    );
    const alreadySent = Number(sentRow.cnt);
    const rateLimited = eligible - alreadySent - wouldSend;

    return { eligible, alreadySent: Math.max(0, alreadySent), rateLimited: Math.max(0, rateLimited), wouldSend };
  }

  private buildQuery(campaign: AutomatedCampaign, channel: 'push' | 'email', skipExclusions: boolean) {
    const conditions: string[] = ['u.active = 1'];
    const params: any[] = [];

    // Trigger condition
    this.applyTriggerCondition(campaign, conditions, params);

    // Extra filters
    let extraFilters: Record<string, any> = {};
    try { extraFilters = campaign.extra_filters ? JSON.parse(campaign.extra_filters) : {}; } catch {}
    this.applyExtraFilters(extraFilters, conditions, params);

    // Consent: promocional forces marketing_consent
    if (campaign.tipo === 'promocional') {
      conditions.push('u.marketing_consent = 1');
    }

    // Push requires device_token
    if (channel === 'push') {
      conditions.push(`u.device_token IS NOT NULL AND u.device_token != ''`);
    }

    if (!skipExclusions) {
      // Exclude already sent (per campaign, per channel, up to max_sends_per_user)
      conditions.push(`u.id NOT IN (
        SELECT cs.user_id FROM campaign_sends cs
        WHERE cs.campaign_id = ? AND cs.channel = ?
        GROUP BY cs.user_id HAVING COUNT(*) >= ?
      )`);
      params.push(campaign.id, channel, campaign.max_sends_per_user);

      // Global daily rate limit: 1 per channel per day
      conditions.push(`u.id NOT IN (
        SELECT cs2.user_id FROM campaign_sends cs2
        WHERE cs2.channel = ? AND DATE(cs2.sent_at) = CURDATE()
      )`);
      params.push(channel);
    }

    const where = `WHERE ${conditions.join(' AND ')}`;
    const sql = `SELECT u.id, u.email, COALESCE(u.name, '') AS name, u.device_token
                 FROM users u ${where} ORDER BY u.id ASC`;
    return { sql, params };
  }

  private applyTriggerCondition(campaign: AutomatedCampaign, conditions: string[], params: any[]) {
    switch (campaign.trigger_type) {
      case 'delay_after_signup': {
        const hours = Number(campaign.trigger_value) || 0;
        conditions.push(`u.created_at BETWEEN DATE_SUB(NOW(), INTERVAL ? HOUR) AND DATE_SUB(NOW(), INTERVAL ? HOUR)`);
        params.push(hours + 24, hours);
        break;
      }
      case 'inactivity': {
        const days = Number(campaign.trigger_value) || 0;
        conditions.push(`(u.last_login <= DATE_SUB(NOW(), INTERVAL ? DAY) OR u.last_login IS NULL)`);
        params.push(days);
        break;
      }
      // fixed_date: already checked via shouldRunToday; no extra SQL condition needed
      // manual: no condition
    }
  }

  private applyExtraFilters(f: Record<string, any>, conditions: string[], params: any[]) {
    if (f.faculty_id?.length) {
      conditions.push(`u.faculty_id IN (${f.faculty_id.map(() => '?').join(',')})`);
      params.push(...f.faculty_id);
    }
    if (f.career_id?.length) {
      conditions.push(`u.career_id IN (${f.career_id.map(() => '?').join(',')})`);
      params.push(...f.career_id);
    }
    if (f.is_visible !== undefined) {
      conditions.push(`u.is_visible = ?`);
      params.push(f.is_visible ? 1 : 0);
    }
    if (f.created_at_from) { conditions.push(`u.created_at >= ?`); params.push(f.created_at_from); }
    if (f.created_at_to)   { conditions.push(`u.created_at <= ?`); params.push(f.created_at_to); }
  }

  // ─── Budget tracking ──────────────────────────────────────────────────────────

  async getEmailBudgetUsedToday(): Promise<number> {
    const [autoRow] = await this.campaignRepo.manager.query(
      `SELECT COUNT(*) AS cnt FROM campaign_sends WHERE channel='email' AND DATE(sent_at) = CURDATE()`,
    );
    const [manualRow] = await this.campaignRepo.manager.query(
      `SELECT COALESCE(SUM(success_count), 0) AS cnt FROM audience_campaigns WHERE channel='email' AND dry_run=0 AND DATE(created_at) = CURDATE()`,
    );
    const [newsletterRow] = await this.campaignRepo.manager.query(
      `SELECT COALESCE(SUM(success_count), 0) AS cnt FROM newsletter_logs WHERE DATE(sent_at) = CURDATE()`,
    );
    return Number(autoRow.cnt) + Number(manualRow.cnt) + Number(newsletterRow.cnt);
  }

  // ─── Helpers ──────────────────────────────────────────────────────────────────

  shouldRunToday(campaign: AutomatedCampaign): boolean {
    if (!campaign.active) return false;
    if (campaign.trigger_type === 'manual') return false;
    if (campaign.trigger_type === 'fixed_date') {
      const today = new Date().toISOString().slice(0, 10);
      return campaign.trigger_value === today;
    }
    return true;
  }

  private getChannels(campaign: AutomatedCampaign): ('push' | 'email')[] {
    if (campaign.channel === 'both') return ['push', 'email'];
    return [campaign.channel as 'push' | 'email'];
  }

  private async logAudienceCampaign(
    campaign: AutomatedCampaign,
    channel: 'push' | 'email',
    recipientCount: number,
    successCount: number,
    failCount: number,
  ) {
    await this.audienceCampaignRepo.save(
      this.audienceCampaignRepo.create({
        channel,
        tipo: campaign.tipo,
        filters_json: JSON.stringify({ campaign_id: campaign.id, name: campaign.name }),
        recipient_count: recipientCount,
        success_count: successCount,
        fail_count: failCount,
        sent_by: null,
        dry_run: false,
      }),
    );
  }
}
