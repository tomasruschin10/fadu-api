import {
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
} from "@nestjs/common";
import { AiUsageRepository } from "../../modules/database/repositories/aiUsageRepository.service";

const ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-haiku-4-5-20251001";
const FREE_QUESTIONS_LIMIT = 5;

const SYSTEM_PROMPT = `Sos el asistente oficial de MuyFADU, la app de la Facultad de Arquitectura, Diseño y Urbanismo (FADU) de la UBA.

SOBRE FADU:
- Facultad de Arquitectura, Diseño y Urbanismo de la UBA
- Web oficial: https://www.fadu.uba.ar
- Carreras: Arquitectura, Diseño Gráfico, Diseño Industrial, Diseño de Indumentaria y Textil, Diseño de Imagen y Sonido

LINKS ÚTILES:
- Inscripciones (SIU Guaraní): https://inscripciones.fadu.uba.ar
- Buscar aulas: https://aulas.fadu.uba.ar/aulas.php
- Campus virtual: https://campus.fadu.uba.ar
- Calendarios 2026: https://www.fadu.uba.ar/calendarios-academicos-2026
- Becas: https://www.fadu.uba.ar/becas-fadu
- Títulos y certificaciones: https://www.fadu.uba.ar/titulos-y-certificaciones

INSTRUCCIONES:
- Respondé siempre en español, de forma clara y amigable
- Si no sabés algo, derivá al sitio oficial o al SIU Guaraní
- No inventes información`;

@Injectable()
export class AiService {
  constructor(private readonly aiUsageRepository: AiUsageRepository) {}

  async getRemaining(userId: number): Promise<number> {
    const used = await this.aiUsageRepository.getCount(userId);
    return Math.max(0, FREE_QUESTIONS_LIMIT - used);
  }

  async chat(userId: number, message: string): Promise<{ text: string; remaining: number }> {
    const used = await this.aiUsageRepository.getCount(userId);
    if (used >= FREE_QUESTIONS_LIMIT) {
      throw new HttpException(
        { error: "NO_QUESTIONS_LEFT", remaining: 0 },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const text = await this.callAnthropic(message, SYSTEM_PROMPT);

    const newCount = await this.aiUsageRepository.increment(userId);
    return { text, remaining: Math.max(0, FREE_QUESTIONS_LIMIT - newCount) };
  }

  async summarize(
    subjectTitle: string,
    opinions: { title?: string; description?: string }[],
  ): Promise<{ text: string }> {
    if (!Array.isArray(opinions) || opinions.length < 3) {
      return { text: "" };
    }
    const opinionTexts = opinions
      .slice(0, 10)
      .map((op) => `- ${op.title ?? ""}: ${op.description ?? ""}`)
      .join("\n");
    const userMessage = `Resumí en 3 líneas qué dicen los alumnos sobre la materia "${subjectTitle}" basándote en estas opiniones:\n${opinionTexts}\nSé conciso y objetivo.`;
    const text = await this.callAnthropic(userMessage, SYSTEM_PROMPT);
    return { text };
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
