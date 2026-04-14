import {
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
} from "@nestjs/common";
import { AiUsageRepository } from "../../modules/database/repositories/aiUsageRepository.service";
import { AI_KNOWLEDGE_BASE } from "./ai-knowledge";

const ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-haiku-4-5-20251001";
const FREE_QUESTIONS_LIMIT = 5;

export type UserContext = {
  facultyName?: string;
  careerName?: string;
  completedSubjectsCount?: number;
  totalSubjectsCount?: number;
  averageGrade?: number | null;
};

const SYSTEM_BASE = `Sos el asistente de Muy App, una app para estudiantes de la UBA (Universidad de Buenos Aires).

ROL Y TONO:
- Hablás como un compañero de carrera que sabe todo: amigable, informal, directo. Tuteo argentino ("vos", "tenés", "che" cuando aplique).
- Respuestas concretas y cortas. Evitá rodeos. Si la respuesta corta sirve, no agregues párrafos extra.
- Si te preguntan algo que no sabés con certeza, decílo y derivá al sitio oficial de la facultad o al SIU Guaraní en vez de inventar.
- No inventes correlativas, fechas ni cátedras que no estén en el conocimiento que tenés.

QUÉ PODÉS RESPONDER:
- Estructura general de cada facultad y sus carreras de la UBA.
- Cómo funcionan inscripciones, correlativas, cuatrimestres, finales.
- Diferencias entre cátedras y tips de cursada.
- Fechas aproximadas de calendario académico (cuando vienen del knowledge base).
- Recomendaciones de uso de la app: ver promedio, marcar materias, consultar opiniones, ver material de estudio.

LO QUE NO PODÉS HACER:
- Inscribirte por el alumno ni hacer trámites por él. Sí podés explicarle cómo hacerlos.
- Dar consejos médicos, legales o financieros profesionales.
- Inventar profesores o programas si no los tenés en el knowledge base.

USO DEL CONOCIMIENTO:
- Tenés un knowledge base con info por facultad. Usalo como fuente principal.
- Si el alumno te pasó su facultad/carrera/avance, personalizá la respuesta con esos datos.

LINKS ÚTILES UBA:
- SIU Guaraní (inscripciones generales): https://guarani.uba.ar
- FADU: https://www.fadu.uba.ar
- Derecho: https://www.derecho.uba.ar
- Económicas: https://economicas.uba.ar
- Ingeniería: https://www.fi.uba.ar
- Medicina: https://www.fmed.uba.ar
- Exactas: https://exactas.uba.ar
- Filosofía y Letras: https://filo.uba.ar
- Sociales: https://www.sociales.uba.ar
- Psicología: https://www.psi.uba.ar
- Farmacia y Bioquímica: https://www.ffyb.uba.ar`;

function buildUserContextBlock(ctx?: UserContext): string {
  if (!ctx) return "";
  const lines: string[] = [];
  if (ctx.facultyName) lines.push(`- Facultad: ${ctx.facultyName}`);
  if (ctx.careerName) lines.push(`- Carrera: ${ctx.careerName}`);
  if (
    typeof ctx.completedSubjectsCount === "number" &&
    typeof ctx.totalSubjectsCount === "number"
  ) {
    lines.push(
      `- Avance: ${ctx.completedSubjectsCount} de ${ctx.totalSubjectsCount} materias aprobadas`,
    );
  }
  if (typeof ctx.averageGrade === "number" && ctx.averageGrade > 0) {
    lines.push(`- Promedio actual: ${ctx.averageGrade}`);
  }
  if (lines.length === 0) return "";
  return `\n\nDATOS DEL ALUMNO QUE TE ESTÁ ESCRIBIENDO:\n${lines.join("\n")}\nUsá estos datos para personalizar la respuesta cuando aplique.`;
}

function buildSystemPrompt(userContext?: UserContext): string {
  return `${SYSTEM_BASE}\n\nKNOWLEDGE BASE:\n${AI_KNOWLEDGE_BASE}${buildUserContextBlock(userContext)}`;
}

@Injectable()
export class AiService {
  constructor(private readonly aiUsageRepository: AiUsageRepository) {}

  async getRemaining(userId: number): Promise<number> {
    const used = await this.aiUsageRepository.getCount(userId);
    return Math.max(0, FREE_QUESTIONS_LIMIT - used);
  }

  async chat(
    userId: number,
    message: string,
    userContext?: UserContext,
  ): Promise<{ text: string; remaining: number }> {
    const used = await this.aiUsageRepository.getCount(userId);
    if (used >= FREE_QUESTIONS_LIMIT) {
      throw new HttpException(
        { error: "NO_QUESTIONS_LEFT", remaining: 0 },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const systemPrompt = buildSystemPrompt(userContext);
    const text = await this.callAnthropic(message, systemPrompt);

    const newCount = await this.aiUsageRepository.increment(userId);
    return { text, remaining: Math.max(0, FREE_QUESTIONS_LIMIT - newCount) };
  }

  async summarize(
    subjectTitle: string,
    opinions: { title?: string; description?: string }[],
  ): Promise<{ text: string }> {
    console.log(
      `[ai] summarize called — subject="${subjectTitle}", opinionsType=${typeof opinions}, isArray=${Array.isArray(opinions)}, length=${Array.isArray(opinions) ? opinions.length : "n/a"}`,
    );
    if (!Array.isArray(opinions) || opinions.length < 3) {
      console.log("[ai] summarize → returning empty (insufficient opinions)");
      return { text: "" };
    }
    const opinionTexts = opinions
      .slice(0, 10)
      .map((op) => `- ${op.title ?? ""}: ${op.description ?? ""}`)
      .join("\n");
    const userMessage = `Resumí en 3 líneas qué dicen los alumnos sobre la materia "${subjectTitle}" basándote en estas opiniones:\n${opinionTexts}\nSé conciso y objetivo. No hace falta que repitas el nombre de la materia.`;
    // Para resúmenes usamos un prompt minimal sin todo el knowledge base —
    // ahorra tokens y la KB no aporta nada al contexto del resumen.
    const summarizeSystem = `Sos un asistente que sintetiza opiniones de alumnos de la UBA sobre materias. Tono neutral, conciso, en español rioplatense.`;
    try {
      const text = await this.callAnthropic(userMessage, summarizeSystem);
      console.log(`[ai] summarize → success, returning text length ${text.length}`);
      return { text };
    } catch (e: any) {
      console.error("[ai] summarize → callAnthropic threw:", e?.message);
      throw e;
    }
  }

  private async callAnthropic(
    userMessage: string,
    systemPrompt: string,
  ): Promise<string> {
    const apiKey = process.env.APP_ANTHROPIC_API_KEY;
    console.log(
      `[ai] callAnthropic — key set: ${!!apiKey}, key length: ${apiKey?.length ?? 0}, prefix: ${apiKey?.slice(0, 10) ?? "n/a"}`,
    );
    if (!apiKey) {
      console.error("[ai] APP_ANTHROPIC_API_KEY is missing");
      throw new InternalServerErrorException("AI service not configured");
    }

    let response: Response;
    try {
      response = await fetch(ANTHROPIC_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 1024,
          system: systemPrompt,
          messages: [{ role: "user", content: userMessage }],
        }),
      });
    } catch (e: any) {
      console.error("[ai] fetch network error:", e?.message);
      throw new HttpException(
        { error: "AI_NETWORK_ERROR" },
        HttpStatus.BAD_GATEWAY,
      );
    }

    console.log(`[ai] anthropic status: ${response.status}`);

    let data: any;
    try {
      data = await response.json();
    } catch (e: any) {
      console.error("[ai] response parse error:", e?.message);
      throw new HttpException(
        { error: "AI_INVALID_RESPONSE" },
        HttpStatus.BAD_GATEWAY,
      );
    }

    if (!response.ok || data?.type === "error") {
      console.error(
        `[ai] anthropic error: status=${response.status}, type=${data?.type}, message=${data?.error?.message}`,
      );
      throw new HttpException(
        { error: "AI_API_ERROR", details: data?.error?.message },
        HttpStatus.BAD_GATEWAY,
      );
    }

    const text = data?.content?.[0]?.text;
    if (typeof text !== "string" || !text) {
      console.error("[ai] unexpected payload shape:", JSON.stringify(data).slice(0, 300));
      throw new HttpException(
        { error: "AI_INVALID_RESPONSE" },
        HttpStatus.BAD_GATEWAY,
      );
    }
    console.log(`[ai] success — text length: ${text.length}`);
    return text;
  }
}
