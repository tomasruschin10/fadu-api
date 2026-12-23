import {
  Body,
  Controller,
  HttpCode,
  Post,
  Get,
  Put,
  Delete,
  Param,
  UseGuards,
  Query,
} from "@nestjs/common";
import { ApiTags, ApiResponse } from "@nestjs/swagger";
import { AuthGuard } from "@nestjs/passport";

import { HistoriaRepository } from "src/modules/database/repositories/historiaRepository.service";
import { SubmitHistoriaDto } from "./dto/HistoriaDto.dto";
import { EmailService } from "../email/email.service";
import { FromEmails } from "../email/fromEmails.enum";

const NOTIFY_EMAIL = "muyfadu@gmail.com";

@ApiTags("Historia")
@Controller("historia")
export class HistoriaController {
  constructor(
    private readonly repo: HistoriaRepository,
    private readonly emailService: EmailService,
  ) {}

  /** Public. Any user can submit a story. Admin reviews before publishing. */
  @Post()
  @HttpCode(201)
  @ApiResponse({ status: 201, description: "Story received, pending review" })
  async submit(
    @Body() body: SubmitHistoriaDto,
  ): Promise<{ statusCode: number; ok: true }> {
    const nombre = (body.nombre || "").trim();
    const carrera = (body.carrera || "").trim();
    const facultad = (body.facultad || "").trim() || null;
    const email = (body.email || "").trim().toLowerCase();
    const historia = (body.historia || "").trim();
    const publicar = body.publicar !== false;

    const row = await this.repo.submit({
      nombre, carrera, facultad, email, historia, publicar,
    });

    // Fire-and-forget: le avisa a Tomás que llegó una historia a moderar.
    this.notifyAdmin(row.id, nombre, carrera, facultad, historia, email).catch(() => {});

    return { statusCode: 201, ok: true };
  }

  /** Public. Returns the published stories for the /mi-historia-uba page. */
  @Get()
  @ApiResponse({ status: 200, description: "Published stories" })
  async list(): Promise<{
    items: Array<{
      id: number;
      nombre: string;
      carrera: string;
      facultad: string | null;
      historia: string;
      created_at: string;
    }>;
  }> {
    const rows = await this.repo.listPublished(100);
    return {
      items: rows.map((r) => ({
        id: r.id,
        nombre: r.nombre,
        carrera: r.carrera,
        facultad: r.facultad,
        historia: r.historia,
        created_at: r.created_at.toISOString(),
      })),
    };
  }

  // ─── ADMIN ENDPOINTS (JWT required) ──────────────────────────────────────

  /** Admin. Lista TODAS las historias (published y pending). */
  @Get("admin/all")
  @UseGuards(AuthGuard("jwt"))
  async listAll(
    @Query("status") status?: "pending" | "published" | "all",
  ): Promise<{ items: Array<{
    id: number; nombre: string; carrera: string; facultad: string | null;
    email: string; historia: string; publicar: boolean; published: boolean;
    created_at: string;
  }> }> {
    const rows = await this.repo.listAll(status || "all");
    return {
      items: rows.map((r) => ({
        id: r.id,
        nombre: r.nombre,
        carrera: r.carrera,
        facultad: r.facultad,
        email: r.email,
        historia: r.historia,
        publicar: r.publicar,
        published: r.published,
        created_at: r.created_at.toISOString(),
      })),
    };
  }

  @Put("admin/:id/publish")
  @UseGuards(AuthGuard("jwt"))
  async publish(@Param("id") id: string): Promise<{ ok: true }> {
    await this.repo.publish(Number(id));
    return { ok: true };
  }

  @Put("admin/:id/unpublish")
  @UseGuards(AuthGuard("jwt"))
  async unpublish(@Param("id") id: string): Promise<{ ok: true }> {
    await this.repo.unpublish(Number(id));
    return { ok: true };
  }

  @Delete("admin/:id")
  @UseGuards(AuthGuard("jwt"))
  async remove(@Param("id") id: string): Promise<{ ok: true }> {
    await this.repo.remove(Number(id));
    return { ok: true };
  }

  private async notifyAdmin(
    id: number,
    nombre: string,
    carrera: string,
    facultad: string | null,
    historia: string,
    email: string,
  ): Promise<void> {
    const safeHistoria = historia
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .slice(0, 3000);
    await this.emailService.sendEmail({
      from: FromEmails.NoReply,
      to: NOTIFY_EMAIL,
      subject: `Nueva historia UBA de ${nombre} (${carrera})`,
      html: `
        <h2>Nueva historia para moderar #${id}</h2>
        <p><strong>${nombre}</strong> — ${carrera}${facultad ? " · " + facultad : ""}</p>
        <p style="color:#666;font-size:12px;">${email}</p>
        <hr/>
        <p style="white-space:pre-wrap;">${safeHistoria}</p>
        <hr/>
        <p style="color:#999;font-size:12px;">Entrá al panel admin de fadu-dashboard para publicarla o descartarla.</p>
      `,
    });
  }
}
