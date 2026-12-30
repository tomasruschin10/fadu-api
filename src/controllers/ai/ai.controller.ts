import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiResponse } from "@nestjs/swagger";
import { Throttle, ThrottlerGuard } from "@nestjs/throttler";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { AiService, UserContext } from "./ai.service";
import { AiSummaryCronService } from "./ai-summary-cron.service";
import { AiUpgradeInterestRepository } from "src/modules/database/repositories/aiUpgradeInterestRepository.service";
import { AiPublicUsageRepository } from "src/modules/database/repositories/aiPublicUsageRepository.service";

const PUBLIC_DAILY_CAP = 200;

type ChatBody = {
  message: string;
  userContext?: UserContext;
};
type ChatPublicBody = {
  message: string;
  subjectId?: number;
  subjectName?: string;
  history?: { role: "user" | "assistant"; content: string }[];
};
type SummarizeBody = {
  subjectTitle: string;
  opinions: { title?: string; description?: string }[];
};

@ApiTags("AI")
@Controller("ai")
export class AiController {
  constructor(
    private readonly aiService: AiService,
    private readonly summaryCron: AiSummaryCronService,
    private readonly upgradeInterestRepo: AiUpgradeInterestRepository,
    private readonly aiPublicUsageRepo: AiPublicUsageRepository,
  ) {}

  @UseGuards(ThrottlerGuard)
  @Throttle(5, 86400)
  @Post("chat-public")
  @ApiResponse({ status: 201, description: "AI public chat response" })
  async chatPublic(
    @Body() body: ChatPublicBody,
  ): Promise<{ text: string }> {
    // Capa 0: validación de input
    const message = (body?.message ?? "").trim();
    if (!message || message.length > 500) {
      throw new HttpException(
        { error: "INVALID_INPUT", message: "El mensaje debe tener entre 1 y 500 caracteres." },
        HttpStatus.BAD_REQUEST,
      );
    }
    const subjectId =
      body?.subjectId && Number.isInteger(body.subjectId) && body.subjectId > 0
        ? body.subjectId
        : undefined;

    const subjectName = typeof body?.subjectName === "string"
      ? body.subjectName.replace(/[\r\n]/g, " ").trim().slice(0, 150) || undefined
      : undefined;

    // Capa 2: tope global diario
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD UTC
    const currentCount = await this.aiPublicUsageRepo.getCount(today);
    if (currentCount >= PUBLIC_DAILY_CAP) {
      throw new HttpException(
        { error: "DAILY_LIMIT_REACHED", message: "El chat alcanzó su límite diario. Volvé mañana." },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    // Historial corto (solo para el asistente general; saneado)
    const history = Array.isArray(body?.history)
      ? body.history
          .filter((h) => h && (h.role === "user" || h.role === "assistant") && typeof h.content === "string")
          .slice(-6)
          .map((h) => ({ role: h.role, content: h.content.slice(0, 1000) }))
      : [];

    // Asistente inteligente con data real (tools). Si viene una materia, se la
    // pasamos como contexto para que use ese id directo (cátedras, dificultad, etc).
    const { text } = await this.aiService.chatPublicSmart(
      message,
      history,
      subjectId ? { subjectId, subjectName } : undefined,
    );

    // Incremento inmediato post-éxito — antes de retornar
    try {
      await this.aiPublicUsageRepo.increment(today);
    } catch (e) {
      console.error("[ai-public] failed to increment daily counter:", (e as any)?.message);
    }

    return { text };
  }

  @UseGuards(JwtAuthGuard)
  @Post("upgrade-interest")
  @ApiResponse({ status: 201, description: "Register interest in AI premium" })
  async registerUpgradeInterest(@Req() req: any) {
    const userId = req.user?.userId ?? req.user?.id;
    const result = await this.upgradeInterestRepo.register(userId);
    return { statusCode: 200, ...result };
  }

  @UseGuards(JwtAuthGuard)
  @Get("upgrade-interest/count")
  @ApiResponse({ status: 200, description: "Count of distinct users interested" })
  async upgradeInterestCount() {
    const total = await this.upgradeInterestRepo.totalCount();
    const distinct = await this.upgradeInterestRepo.distinctUserCount();
    return { total, distinct };
  }

  @UseGuards(JwtAuthGuard)
  @Get("quota")
  @ApiResponse({ status: 200, description: "Remaining free AI questions" })
  async getQuota(@Req() req: any): Promise<{ remaining: number }> {
    const remaining = await this.aiService.getRemaining(req.user.userId);
    return { remaining };
  }

  @UseGuards(JwtAuthGuard)
  @Post("chat")
  @ApiResponse({ status: 201, description: "AI chat response" })
  async chat(
    @Req() req: any,
    @Body() body: ChatBody,
  ): Promise<{ text: string; remaining: number }> {
    return this.aiService.chat(
      req.user.userId,
      body?.message ?? "",
      body?.userContext,
    );
  }

  // ---- Async summarize (avoids 504 gateway timeout) ----

  private summaryCache = new Map<
    string,
    { status: "pending" | "done" | "error"; text: string; ts: number }
  >();

  @UseGuards(JwtAuthGuard)
  @Post("summarize")
  @HttpCode(202)
  @ApiResponse({ status: 202, description: "Summary job accepted" })
  async summarize(
    @Body() body: SummarizeBody,
  ): Promise<{ jobId: string; status: string }> {
    const jobId = `sum-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    this.summaryCache.set(jobId, { status: "pending", text: "", ts: Date.now() });

    // Fire-and-forget — runs after the 202 response is sent.
    this.aiService
      .summarize(body?.subjectTitle ?? "", body?.opinions ?? [])
      .then((result) => {
        this.summaryCache.set(jobId, {
          status: "done",
          text: result.text ?? "",
          ts: Date.now(),
        });
      })
      .catch((e) => {
        console.error(`[ai] summarize job ${jobId} failed:`, e?.message);
        this.summaryCache.set(jobId, {
          status: "error",
          text: "",
          ts: Date.now(),
        });
      });

    // Cleanup entries older than 10 minutes.
    const cutoff = Date.now() - 10 * 60 * 1000;
    for (const [k, v] of this.summaryCache) {
      if (v.ts < cutoff) this.summaryCache.delete(k);
    }

    return { jobId, status: "pending" };
  }

  @UseGuards(JwtAuthGuard)
  @Get("summarize/:jobId")
  @ApiResponse({ status: 200, description: "Summary job result" })
  async summarizeResult(
    @Param("jobId") jobId: string,
  ): Promise<{ status: string; text: string }> {
    const entry = this.summaryCache.get(jobId);
    if (!entry) return { status: "not_found", text: "" };
    return { status: entry.status, text: entry.text };
  }

  @UseGuards(JwtAuthGuard)
  @Post("generate-summaries")
  @HttpCode(202)
  @ApiResponse({ status: 202, description: "Manual summary generation triggered" })
  async generateSummaries() {
    this.summaryCron.runOnce("manual");
    return { statusCode: 202, message: "summary generation started" };
  }
}
