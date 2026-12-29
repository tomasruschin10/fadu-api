import {
  Injectable,
  Inject,
  Logger,
  InternalServerErrorException,
} from "@nestjs/common";
import { Repository } from "typeorm";
import * as crypto from "crypto";
import * as config from "config";
import { BrevoClient } from "@getbrevo/brevo";

import { NewsletterLog } from "src/models/newsletter-log.entity";
import { NewsletterUnsubscribed } from "src/models/newsletter-unsubscribed.entity";
import { AiService } from "src/controllers/ai/ai.service";
import { buildNewsletterHTML } from "./newsletter.template";

const SENDER_EMAIL = "hola@muyapp.com";
const SENDER_NAME = "Muy App";
const TEST_EMAIL = "hola@muyapp.com";
const DEFAULT_AUDIENCE_LIMIT = 300;
const SEND_DELAY_MS = 250;
const WEB_BASE = "https://muyapp.com";
const API_BASE = "https://api.masfadu.com";

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

@Injectable()
export class NewsletterService {
  private readonly logger = new Logger(NewsletterService.name);

  constructor(
    @Inject("NEWSLETTER_LOG_REPOSITORY")
    private readonly logRepo: Repository<NewsletterLog>,
    @Inject("NEWSLETTER_UNSUBSCRIBED_REPOSITORY")
    private readonly unsubRepo: Repository<NewsletterUnsubscribed>,
    private readonly aiService: AiService,
  ) {}

  // ─── Public API ────────────────────────────────────────────────────────────

  async sendBiweeklyNewsletter(
    testOnly = false,
  ): Promise<{ sent: number; failed: number; skipped: boolean }> {
    this.logger.log(`sendBiweeklyNewsletter — testOnly=${testOnly}`);

    // 1. Gather data
    const data = await this.gatherData();

    // 2. Generate content via OpenAI
    const { subject, html } = await this.generateEmailContent(data);
    const preview = subject.slice(0, 497);

    // 3. Determine audience
    const audience = await this.getAudience(testOnly);
    if (audience.length === 0) {
      this.logger.warn("newsletter: no recipients, skipping");
      return { sent: 0, failed: 0, skipped: true };
    }

    this.logger.log(
      `newsletter: sending to ${audience.length} recipient(s) (testOnly=${testOnly})`,
    );

    // 4. Send
    let sent = 0;
    let failed = 0;

    for (const recipient of audience) {
      try {
        const unsubUrl = this.buildUnsubscribeUrl(recipient.email);
        const personalizedHtml = html.replace(/\{\{UNSUBSCRIBE_URL\}\}/g, unsubUrl);
        await this.sendEmail(recipient.email, recipient.name, subject, personalizedHtml);
        sent++;
      } catch (e: any) {
        this.logger.warn(`newsletter: failed to send to ${recipient.email}: ${e?.message}`);
        failed++;
      }

      if (audience.indexOf(recipient) < audience.length - 1) {
        await sleep(SEND_DELAY_MS);
      }
    }

    // 5. Log result
    await this.logRepo.save(
      this.logRepo.create({
        recipients_count: audience.length,
        success_count: sent,
        fail_count: failed,
        content_preview: preview,
      }),
    );

    this.logger.log(`newsletter done. sent=${sent} failed=${failed}`);
    return { sent, failed, skipped: false };
  }

  async unsubscribe(email: string, token: string): Promise<{ ok: boolean }> {
    if (!this.verifyUnsubscribeToken(email, token)) {
      return { ok: false };
    }
    try {
      await this.unsubRepo
        .createQueryBuilder()
        .insert()
        .into(NewsletterUnsubscribed)
        .values({ email: email.toLowerCase().trim() })
        .orIgnore()
        .execute();
    } catch {
      // duplicate — already unsubscribed, still counts as ok
    }
    return { ok: true };
  }

  getLastLogs(limit = 10): Promise<NewsletterLog[]> {
    return this.logRepo.find({ order: { sent_at: "DESC" }, take: limit });
  }

  // ─── Private helpers ───────────────────────────────────────────────────────

  private async gatherData(): Promise<NewsletterData> {
    const since15 = new Date(Date.now() - 15 * 24 * 3600 * 1000);
    const since30 = new Date(Date.now() - 30 * 24 * 3600 * 1000);

    const [recentPosts, topSubjectsRaw, newOpinionsCount, newUsersCount] =
      await Promise.all([
        // Recent published blog posts (last 15 days)
        this.logRepo.manager.query(
          `SELECT id, title, slug, excerpt FROM blog_posts
           WHERE status = 'published' AND published_at >= ?
           ORDER BY published_at DESC LIMIT 4`,
          [since15.toISOString().slice(0, 19).replace("T", " ")],
        ) as Promise<{ id: number; title: string; slug: string; excerpt: string }[]>,

        // Top subjects by opinion count in last 15 days
        this.logRepo.manager.query(
          `SELECT o.subject_id, s.name AS subject_name, s.faculty_id, COUNT(*) AS opinion_count
           FROM opinions o
           LEFT JOIN subjects s ON s.id = o.subject_id
           WHERE o.created_at >= ?
           GROUP BY o.subject_id, s.name, s.faculty_id
           ORDER BY opinion_count DESC
           LIMIT 3`,
          [since15.toISOString().slice(0, 19).replace("T", " ")],
        ) as Promise<{ subject_id: number; subject_name: string; faculty_id: number | null; opinion_count: number }[]>,

        // New opinions in last 15 days
        this.logRepo.manager.query(
          `SELECT COUNT(*) AS cnt FROM opinions WHERE created_at >= ?`,
          [since15.toISOString().slice(0, 19).replace("T", " ")],
        ).then((r: any[]) => Number(r[0]?.cnt ?? 0)),

        // New users in last 30 days
        this.logRepo.manager.query(
          `SELECT COUNT(*) AS cnt FROM users WHERE created_at >= ?`,
          [since30.toISOString().slice(0, 19).replace("T", " ")],
        ).then((r: any[]) => Number(r[0]?.cnt ?? 0)),
      ]);

    return {
      recentPosts,
      topSubjects: topSubjectsRaw.map((s) => ({
        id: s.subject_id,
        name: s.subject_name ?? `Materia #${s.subject_id}`,
        opinionCount: Number(s.opinion_count),
      })),
      newOpinionsCount,
      newUsersCount,
    };
  }

  private async generateEmailContent(
    data: NewsletterData,
  ): Promise<{ subject: string; html: string }> {
    // Build structured data for the prompt
    const postsForPrompt = data.recentPosts.map((p) => ({
      title: p.title,
      excerpt: p.excerpt,
      url: `${WEB_BASE}/blog/${p.slug}`,
    }));

    const subjectsForPrompt = data.topSubjects.map((s) => ({
      name: s.name,
      opinionsCount: s.opinionCount,
      url: `${WEB_BASE}/materia/${s.id}`,
    }));

    const systemPrompt = `Sos el equipo de contenidos de Muy App, una app para estudiantes de la UBA (Universidad de Buenos Aires).
Generás newsletters quincenales para usuarios activos de la app.
Tono: cercano, informal, tuteo argentino ("vos", "tenés", "che" cuando aplique). Conciso y útil.

FORMATO DE RESPUESTA — SOLO JSON, sin bloques de código, sin texto extra:
{
  "subject": "Asunto del email (máximo 60 caracteres, directo y atractivo)",
  "intro": "Párrafo de bienvenida de 2-3 oraciones. Mencionar estadísticas clave (opiniones nuevas, estudiantes nuevos). Sin saludos genéricos.",
  "posts": [array de posts con title, excerpt y url EXACTAMENTE como te los paso — no los modifiques],
  "topSubjects": [array de materias con name, opinionsCount y url EXACTAMENTE como te los paso — no los modifiques]
}

IMPORTANTE: Copiá posts[] y topSubjects[] del input sin modificar ningún campo. Solo generá subject e intro.`;

    const userMessage = [
      "Generá el newsletter quincenal de Muy App con estos datos:",
      "",
      `📊 ESTADÍSTICAS DE LA COMUNIDAD:`,
      `- Opiniones nuevas (últimos 15 días): ${data.newOpinionsCount}`,
      `- Nuevos estudiantes (últimos 30 días): ${data.newUsersCount}`,
      "",
      "📚 POSTS (pasalos exactamente en posts[]):",
      JSON.stringify(postsForPrompt, null, 2),
      "",
      "🔥 MATERIAS ACTIVAS (pasalas exactamente en topSubjects[]):",
      JSON.stringify(subjectsForPrompt, null, 2),
      "",
      "Respondé SOLO con el JSON.",
    ].join("\n");

    const text = await this.aiService.callOpenAI(userMessage, systemPrompt, 1200);

    // Extract JSON (handle optional fenced code block)
    const trimmed = text.trim();
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
    const jsonStr = fenced
      ? fenced[1].trim()
      : trimmed.slice(trimmed.indexOf("{"), trimmed.lastIndexOf("}") + 1);

    let parsed: any;
    try {
      parsed = JSON.parse(jsonStr);
    } catch {
      throw new InternalServerErrorException(
        "AI response for newsletter was not valid JSON",
      );
    }

    const subject = String(parsed?.subject ?? "Novedades de Muy App").slice(0, 150);
    const intro = String(parsed?.intro ?? "");
    const posts: Array<{ title: string; excerpt: string; url: string }> =
      Array.isArray(parsed?.posts) ? parsed.posts : postsForPrompt;
    const topSubjects: Array<{ name: string; opinionsCount: number; url: string }> =
      Array.isArray(parsed?.topSubjects) ? parsed.topSubjects : subjectsForPrompt;

    const html = buildNewsletterHTML({
      subject,
      intro,
      posts,
      topSubjects,
      unsubscribeUrl: "{{UNSUBSCRIBE_URL}}",
    });

    return { subject, html };
  }

  private async getAudience(
    testOnly: boolean,
  ): Promise<{ email: string; name: string }[]> {
    if (testOnly) {
      return [{ email: TEST_EMAIL, name: "Equipo Muy App" }];
    }

    const limit = config.has('brevo.dailyLimit')
      ? (config.get('brevo.dailyLimit') as number)
      : DEFAULT_AUDIENCE_LIMIT;

    const unsubscribed = await this.unsubRepo.find({ select: ["email"] });
    const unsubEmails = unsubscribed.map((u) => u.email.toLowerCase().trim());

    const notInUnsub = (col: string) =>
      unsubEmails.length > 0
        ? `AND LOWER(${col}) NOT IN (${unsubEmails.map(() => "?").join(",")})`
        : "";

    // Suscriptores del popup de la web (se anotaron explicitamente)
    const popupRows: { email: string; name: string }[] = await this.logRepo.manager.query(
      `SELECT ns.email, '' AS name
       FROM newsletter_subscribers ns
       WHERE ns.active = 1
         AND ns.email IS NOT NULL AND ns.email != ''
         ${notInUnsub("ns.email")}
       ORDER BY ns.created_at DESC`,
      unsubEmails,
    );

    // Usuarios activos de la app (ultimos 30 dias)
    const userRows: { email: string; name: string }[] = await this.logRepo.manager.query(
      `SELECT u.id, u.email, COALESCE(u.name, '') AS name
       FROM users u
       INNER JOIN user_actions ua ON ua.user_id = u.id
       WHERE ua.created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
         AND u.email IS NOT NULL AND u.email != ''
         ${notInUnsub("u.email")}
       GROUP BY u.id, u.email, u.name
       ORDER BY MAX(ua.created_at) DESC
       LIMIT ${limit}`,
      unsubEmails,
    );

    // Merge con dedupe (prioridad a los del popup), tope en el limite diario
    const seen = new Set<string>();
    const audience: { email: string; name: string }[] = [];
    for (const r of [...popupRows, ...userRows]) {
      const key = (r.email || "").toLowerCase().trim();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      audience.push({ email: r.email, name: r.name || "" });
      if (audience.length >= limit) break;
    }

    return audience;
  }

  async sendEmail(
    toEmail: string,
    toName: string,
    subject: string,
    html: string,
  ): Promise<void> {
    const apiKey = this.getBrevoKey();
    const client = new BrevoClient({ apiKey });

    this.logger.debug(`[Brevo] sending to ${toEmail} | subject: "${subject}"`);
    try {
      const result = await client.transactionalEmails.sendTransacEmail({
        sender: { email: SENDER_EMAIL, name: SENDER_NAME },
        to: [{ email: toEmail, name: toName || toEmail }],
        subject,
        htmlContent: html,
        headers: {
          "List-Unsubscribe": `<${this.buildUnsubscribeUrl(toEmail)}>`,
          "X-Mailer": "MuyApp Newsletter",
        },
      });
      this.logger.debug(`[Brevo] accepted for ${toEmail} | messageId: ${(result as any)?.body?.messageId ?? 'n/a'}`);
    } catch (err: any) {
      const status = err?.statusCode ?? err?.response?.statusCode ?? err?.status ?? 'unknown';
      const body = err?.body ?? err?.response?.body ?? err?.response?.data;
      this.logger.error(
        `[Brevo] API error sending to ${toEmail} | HTTP ${status} | ${JSON.stringify(body)}`,
        err?.stack,
      );
      throw err;
    }
  }

  buildUnsubscribeUrl(email: string): string {
    const secret = this.getHmacSecret();
    const token = crypto
      .createHmac("sha256", secret)
      .update(email.toLowerCase().trim())
      .digest("hex");
    return `${API_BASE}/newsletter/unsubscribe?email=${encodeURIComponent(email)}&token=${token}`;
  }

  buildOptInUrl(email: string): string {
    const secret = this.getHmacSecret();
    const token = crypto
      .createHmac("sha256", secret)
      .update(`optin:${email.toLowerCase().trim()}`)
      .digest("hex");
    return `${API_BASE}/consent/opt-in?email=${encodeURIComponent(email)}&token=${token}`;
  }

  buildOptOutUrl(email: string): string {
    const secret = this.getHmacSecret();
    const token = crypto
      .createHmac("sha256", secret)
      .update(`optout:${email.toLowerCase().trim()}`)
      .digest("hex");
    return `${API_BASE}/consent/opt-out?email=${encodeURIComponent(email)}&token=${token}`;
  }

  /** Verify a consent token (opt-in or opt-out). prefix = 'optin' | 'optout' */
  verifyConsentToken(prefix: 'optin' | 'optout', email: string, token: string): boolean {
    const secret = this.getHmacSecret();
    const expected = crypto
      .createHmac("sha256", secret)
      .update(`${prefix}:${email.toLowerCase().trim()}`)
      .digest("hex");
    try {
      return crypto.timingSafeEqual(
        Buffer.from(token, "hex"),
        Buffer.from(expected, "hex"),
      );
    } catch {
      return false;
    }
  }

  /**
   * Replace {{UNSUBSCRIBE_URL}} and {{OPT_IN_URL}} placeholders.
   * For 'servicio' tipo, auto-appends a footer if neither link is already in the HTML.
   */
  injectConsentLinks(html: string, unsubUrl: string, optInUrl: string, tipo: string): string {
    let result = (html || '')
      .replace(/\{\{UNSUBSCRIBE_URL\}\}/g, unsubUrl)
      .replace(/\{\{OPT_IN_URL\}\}/g, optInUrl);

    if (tipo === 'servicio' && !result.includes(unsubUrl) && !result.includes(optInUrl)) {
      result += `
<div style="margin-top:24px;padding:16px;text-align:center;font-size:12px;color:#9CA3AF;border-top:1px solid #f0f0f0;">
  <a href="${optInUrl}" style="color:#DA673A;text-decoration:none;">Suscribirme a novedades</a>
  &nbsp;·&nbsp;
  <a href="${unsubUrl}" style="color:#9CA3AF;text-decoration:none;">Cancelar suscripción</a>
</div>`;
    }
    return result;
  }

  private verifyUnsubscribeToken(email: string, token: string): boolean {
    const secret = this.getHmacSecret();
    const expected = crypto
      .createHmac("sha256", secret)
      .update(email.toLowerCase().trim())
      .digest("hex");
    return crypto.timingSafeEqual(
      Buffer.from(token, "hex"),
      Buffer.from(expected, "hex"),
    );
  }

  getHmacSecret(): string {
    const secret =
      (config.get("newsletter.hmacSecret") as string) ||
      process.env.NEWSLETTER_HMAC_SECRET ||
      "change-me-in-production";
    return secret;
  }

  private getBrevoKey(): string {
    const key =
      (config.get("brevo.apiKey") as string) || process.env.BREVO_API_KEY;
    if (!key) throw new InternalServerErrorException("Brevo API key not configured");
    return key;
  }

}

interface NewsletterData {
  recentPosts: { id: number; title: string; slug: string; excerpt: string }[];
  topSubjects: { id: number; name: string; opinionCount: number }[];
  newOpinionsCount: number;
  newUsersCount: number;
}
