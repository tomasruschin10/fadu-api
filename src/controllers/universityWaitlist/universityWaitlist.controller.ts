import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Query,
} from "@nestjs/common";
import { ApiTags, ApiResponse, ApiQuery } from "@nestjs/swagger";

import { UniversityWaitlistRepository } from "src/modules/database/repositories/universityWaitlistRepository.service";
import { UniversityWaitlistDto } from "./dto/UniversityWaitlistDto.dto";
import { EmailService } from "../email/email.service";
import { FromEmails } from "../email/fromEmails.enum";

const WAITLIST_TARGET = 100;
const NOTIFY_EMAIL = "muyfadu@gmail.com";

@ApiTags("UniversityWaitlist")
@Controller("university-waitlist")
export class UniversityWaitlistController {
  constructor(
    private readonly repo: UniversityWaitlistRepository,
    private readonly emailService: EmailService,
  ) {}

  /** Public. Idempotent — returns 201 if newly created, 200 if already present. */
  @Post()
  @HttpCode(200)
  @ApiResponse({ status: 200, description: "Email registered for university" })
  async register(
    @Body() body: UniversityWaitlistDto,
  ): Promise<{ statusCode: number; created: boolean; total: number }> {
    const email = (body.email || "").trim().toLowerCase();
    const universitySlug = (body.university_slug || "").trim().toLowerCase();
    const { created } = await this.repo.register(email, universitySlug);
    const total = await this.repo.countByUniversity(universitySlug);

    // Fire-and-forget mail notifications (no bloquea la respuesta).
    if (created) {
      this.notifySignup(email, universitySlug, total).catch(() => {});
      this.welcomeUser(email, universitySlug, total).catch(() => {});
      if (total === WAITLIST_TARGET) {
        this.notifyMilestone(universitySlug, total).catch(() => {});
      }
    }

    return {
      statusCode: created ? 201 : 200,
      created,
      total,
    };
  }

  /** Public. Returns count for a single university. */
  @Get("count")
  @ApiQuery({ name: "uni", required: true, type: String })
  @ApiResponse({ status: 200, description: "Signups count for the given university" })
  async count(@Query("uni") uni: string): Promise<{ total: number }> {
    const slug = (uni || "").trim().toLowerCase();
    if (!slug) return { total: 0 };
    const total = await this.repo.countByUniversity(slug);
    return { total };
  }

  /** Public. Returns counts for all universities as a map. */
  @Get("counts")
  @ApiResponse({ status: 200, description: "Counts for all universities" })
  async counts(): Promise<Record<string, number>> {
    return this.repo.countsAll();
  }

  // ─────────────────────────────── private ─────────────────────────────────
  private async notifySignup(email: string, uni: string, total: number): Promise<void> {
    const percent = Math.min(100, Math.round((total / WAITLIST_TARGET) * 100));
    const uniLabel = uni.toUpperCase();
    const mailOptions = {
      from: FromEmails.NoReply,
      to: NOTIFY_EMAIL,
      subject: `Nuevo interesado en Muy App para ${uniLabel} (${total}/${WAITLIST_TARGET})`,
      html: `
        <html>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1a1a1a;">
            <h2 style="color: #EB5E29;">Nuevo signup · ${uniLabel}</h2>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Universidad:</strong> ${uniLabel}</p>
            <p><strong>Total anotados:</strong> ${total} de ${WAITLIST_TARGET} (${percent}%)</p>
            <p><a href="https://muyapp.com/universidad/${uni}">Ver landing</a></p>
          </body>
        </html>
      `,
    };
    await this.emailService.sendEmail(mailOptions);
  }

  private async welcomeUser(email: string, uni: string, total: number): Promise<void> {
    const uniLabel = uni.toUpperCase();
    const percent = Math.min(100, Math.round((total / WAITLIST_TARGET) * 100));
    const falt = Math.max(0, WAITLIST_TARGET - total);
    const shareText = encodeURIComponent(
      `Vamos a tener opiniones de cátedras, correlativas y materias para ${uniLabel}. Sumate a la lista: https://muyapp.com/universidad/${uni}`
    );
    const waLink = `https://wa.me/?text=${shareText}`;
    const mailOptions = {
      from: FromEmails.NoReply,
      to: email,
      subject: `Te anotaste en Muy App para ${uniLabel} 🎉`,
      html: `
        <html>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1a1a1a; max-width: 560px; margin: 0 auto; padding: 24px;">
            <div style="text-align: center; margin-bottom: 24px;">
              <img src="https://muyapp.com/new-logo.png" alt="Muy App" style="width: 64px; height: 64px; border-radius: 12px;" />
            </div>
            <h2 style="color: #EB5E29; margin-top: 0;">Gracias por sumarte</h2>
            <p>Ya estás en la lista de Muy App para <strong>${uniLabel}</strong>.</p>
            <p style="background: #fff5f0; padding: 16px; border-radius: 12px; margin: 20px 0;">
              Vamos ${total}/${WAITLIST_TARGET} personas. ${falt > 0 ? `Faltan <strong>${falt}</strong> para que arranquemos a construir la versión de ${uniLabel}.` : 'Llegamos a la meta. Estamos arrancando el desarrollo.'}
            </p>
            <h3>¿Qué vas a tener cuando lancemos?</h3>
            <ul>
              <li>Opiniones reales de cátedras escritas por estudiantes</li>
              <li>Todas las materias con correlatividades</li>
              <li>Ranking de cátedras mejor y peor evaluadas</li>
              <li>Ofertas laborales y descuentos para estudiantes</li>
              <li>Comunidad de estudiantes de ${uniLabel}</li>
            </ul>
            <p><strong>Si querés acelerar el lanzamiento</strong>, compartilo con amigos que estudien en ${uniLabel}:</p>
            <p style="margin: 20px 0;">
              <a href="${waLink}" style="display: inline-block; background: #EB5E29; color: white; padding: 12px 20px; border-radius: 10px; text-decoration: none; font-weight: 600;">Compartir por WhatsApp</a>
            </p>
            <p style="color: #666; font-size: 14px; margin-top: 32px;">Mientras tanto, Muy App ya funciona para los 20 mil estudiantes de la UBA.<br/><a href="https://muyapp.com/facultades" style="color: #EB5E29;">Ver cómo es →</a></p>
            <p style="color: #999; font-size: 12px; border-top: 1px solid #eee; padding-top: 16px; margin-top: 32px;">Si no fuiste vos, ignorá este mail. Nunca spam.</p>
          </body>
        </html>
      `,
    };
    await this.emailService.sendEmail(mailOptions);
  }

  private async notifyMilestone(uni: string, total: number): Promise<void> {
    const uniLabel = uni.toUpperCase();
    const mailOptions = {
      from: FromEmails.NoReply,
      to: NOTIFY_EMAIL,
      subject: `🎯 Milestone cumplido: ${uniLabel} llegó a ${total} interesados`,
      html: `
        <html>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1a1a1a;">
            <h2 style="color: #EB5E29;">Milestone · ${uniLabel} cumplió la meta</h2>
            <p><strong>${uniLabel}</strong> llegó a los <strong>${total} interesados</strong>. Es momento de arrancar a construir la versión para esa universidad.</p>
            <h3>Próximos pasos sugeridos:</h3>
            <ul>
              <li>Exportar la lista de mails de la base (tabla <code>university_waitlist</code> con <code>university_slug = '${uni}'</code>)</li>
              <li>Mandarles un mail avisando que arrancamos</li>
              <li>Cargar planes de estudio y carreras de ${uniLabel}</li>
              <li>Agregar ${uniLabel} al onboarding de la app mobile</li>
            </ul>
            <p><a href="https://muyapp.com/universidad/${uni}">Ver landing</a></p>
          </body>
        </html>
      `,
    };
    await this.emailService.sendEmail(mailOptions);
  }
}
