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
