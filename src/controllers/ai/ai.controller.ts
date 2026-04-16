import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiResponse } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { AiService, UserContext } from "./ai.service";
import { AiSummaryCronService } from "./ai-summary-cron.service";
import { AiUpgradeInterestRepository } from "src/modules/database/repositories/aiUpgradeInterestRepository.service";

type ChatBody = {
  message: string;
  userContext?: UserContext;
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
  ) {}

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
    const result = this.summaryCron.runOnce("manual");
    return { statusCode: 202, message: "summary generation started" };
  }
}
