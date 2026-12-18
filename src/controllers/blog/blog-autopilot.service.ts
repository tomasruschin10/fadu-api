import { Injectable, Logger } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";

import { BlogPostRepository } from "src/modules/database/repositories/blogPostRepository.service";
import { OpinionRepository } from "src/modules/database/repositories/opinionRepository.service";
import { AiService } from "../ai/ai.service";

/**
 * Piloto automático del blog: 3 notas por semana (lun, mié y vie).
 * Cada nota es una guía de UNA materia, armada con opiniones reales de la
 * base. Elige la materia con más opiniones que todavía no tiene nota.
 * Dedup: source_url = "autopilot:subject:<id>" (sin migraciones).
 */
@Injectable()
export class BlogAutopilotService {
  private readonly logger = new Logger(BlogAutopilotService.name);
  private running = false;

  constructor(
    private readonly repo: BlogPostRepository,
    private readonly opinions: OpinionRepository,
    private readonly ai: AiService,
  ) {}

  /** 13:00 UTC = 10:00 Buenos Aires, lunes, miércoles y viernes. */
  @Cron("0 13 * * 1,3,5")
  async scheduled() {
    await this.runOnce("cron");
  }

  /** Lanzamiento: una nota extra hoy 16/12 a las 17:00 UTC (18:00 España). */
  @Cron("0 17 16 12 *")
  async launchToday() {
    await this.runOnce("cron");
  }

  async runOnce(trigger: "cron" | "manual") {
    if (this.running) return { ok: false, reason: "already running" };
    this.running = true;
    try {
      const subject = await this.pickNextSubject();
      if (!subject) {
        this.logger.warn("[AUTOPILOT] no quedan materias sin nota");
        return { ok: false, reason: "no subjects left" };
      }

      const snippets = await this.getSnippets(subject.id, 25);
      const facultyName: string | null = subject.faculty_title ?? null;
      const where = facultyName ? ` en ${facultyName}` : "";

      const topic =
        `${subject.name}${where} (UBA): cátedras, cómo se cursa y ` +
        `qué dicen los estudiantes`;

      const context = this.buildContext(subject, snippets);

      this.logger.log(
        `[AUTOPILOT] (${trigger}) generando nota de "${subject.name}" ` +
          `(subject ${subject.id}, ${subject.opinion_count} opiniones)`,
      );

      const gen = await this.ai.generateBlogArticle(
        topic,
        facultyName,
        "guía",
        context,
      );

      const slug = await this.uniqueSlug(gen.slug || `materia-${subject.id}`);
      const post = await this.repo.create({
        title: (gen.title || topic).slice(0, 255),
        slug,
        excerpt: gen.excerpt || null,
        content: gen.content || "",
        cover_image_url: null,
        source_url: `autopilot:subject:${subject.id}`,
        faculty_id: subject.faculty_id ?? null,
        author: "Muy App",
        status: "published",
        published_at: new Date(),
        seo_title: (gen.seo_title || gen.title || topic).slice(0, 255),
        seo_description: gen.seo_description?.slice(0, 255) || null,
      } as any);

      this.logger.log(`[AUTOPILOT] publicada: /blog/${slug}`);
      return { ok: true, slug, subject_id: subject.id, post_id: post?.id };
    } catch (e: any) {
      this.logger.error(`[AUTOPILOT] FALLÓ: ${e?.message}`);
      return { ok: false, reason: e?.message ?? "error" };
    } finally {
      this.running = false;
    }
  }

  /** Materia con más opiniones (mínimo 5) que todavía no tiene nota. */
  private async pickNextSubject(): Promise<any | null> {
    const rows: any[] = await (this.opinions as any).opinionRepository.manager.query(`
      SELECT s.id, s.name, s.faculty_id, s.chairs, f.title AS faculty_title,
             COUNT(o.id) AS opinion_count
      FROM subjects s
      JOIN opinions o ON o.subject_id = s.id
      LEFT JOIN faculties f ON f.id = s.faculty_id
      WHERE o.description IS NOT NULL AND o.description != ''
        AND NOT EXISTS (
          SELECT 1 FROM blog_posts b
          WHERE b.source_url = CONCAT('autopilot:subject:', s.id)
        )
      GROUP BY s.id, s.name, s.faculty_id, s.chairs, f.title
      HAVING COUNT(o.id) >= 5
      ORDER BY opinion_count DESC
      LIMIT 1
    `);
    return rows[0] ?? null;
  }

  private async getSnippets(subjectId: number, limit: number) {
    return this.opinions.getRecentBySubjectIds([subjectId], limit);
  }

  private buildContext(subject: any, snippets: any[]): string {
    const chairs = (subject.chairs || "").toString().trim();
    const lines = snippets.map((op) => {
      const prof =
        op.professor && op.professor.toLowerCase() !== "no especificado"
          ? `[${op.professor}] `
          : "";
      return `- ${prof}${String(op.snippet).replace(/\s+/g, " ").slice(0, 170)}`;
    });
    const perChair = new Map<string, number>();
    for (const op of snippets) {
      const k = (op.professor || "").trim();
      if (k && k.toLowerCase() !== "no especificado") perChair.set(k, (perChair.get(k) || 0) + 1);
    }
    const chairCounts = Array.from(perChair.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([k, n]) => `${k}: ${n}`)
      .join(", ");
    let ctx =
      `DATOS REALES DE MUY APP SOBRE ESTA MATERIA:\n` +
      `- Materia: ${subject.name}\n` +
      (subject.faculty_title ? `- Facultad: ${subject.faculty_title}\n` : "") +
      (chairs ? `- Cátedras cargadas: ${chairs}\n` : "") +
      `- Opiniones de estudiantes en Muy App: ${subject.opinion_count}\n\n` +
      `OPINIONES (usalas para describir cómo es cursarla; no las cites textual ni inventes datos que no estén acá):\n` +
      lines.join("\n") +
      `\n\nREGLAS EXTRA:\n` +
      `- Nada de juicios negativos sobre profesores o cátedras con nombre ("el peor", "no lo recomiendo"). Describí estilos y exigencias, no rankees.\n` +
      `- Hablale a alguien que está por anotarse o empezando a cursar: qué esperar, cuánto exige, consejos concretos.\n` +
      `- Si no sabés un dato (horarios, fechas, correlativas), no lo inventes.\n` +
      `- NO pongas ningún link ni URL salvo exactamente https://muyapp.com/materia/${subject.id}. Nada de links de descarga ni placeholders.\n` +
      `- Escribí los nombres de las cátedras tal cual aparecen en los datos.\n` +
      `- Sé concreto: decí qué se repite en las opiniones (exigencia, carga de TPs, correcciones, ritmo) y usá las cantidades de abajo. Evitá frases vacías como "algunos estudiantes destacan".\n` +
      (chairCounts ? `- Opiniones por cátedra en esta muestra: ${chairCounts}\n` : "") +
      `- Al final, una línea mencionando que en Muy App hay ${subject.opinion_count} opiniones de esta materia en https://muyapp.com/materia/${subject.id}`;
    return ctx.slice(0, 9000);
  }

  private async uniqueSlug(base: string): Promise<string> {
    let slug = base.slice(0, 180);
    let i = 2;
    while (await this.repo.slugExists(slug)) slug = `${base.slice(0, 175)}-${i++}`;
    return slug;
  }
}
