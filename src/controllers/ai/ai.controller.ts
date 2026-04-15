import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiResponse } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { AiService, UserContext } from "./ai.service";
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

  @UseGuards(JwtAuthGuard)
  @Post("summarize")
  @ApiResponse({ status: 201, description: "AI summary of opinions" })
  async summarize(
    @Body() body: SummarizeBody,
  ): Promise<{ text: string }> {
    console.log(
      `[ai] /ai/summarize body keys: ${Object.keys(body || {}).join(",")}, opinions length: ${Array.isArray(body?.opinions) ? body.opinions.length : "not array"}`,
    );
    return this.aiService.summarize(
      body?.subjectTitle ?? "",
      body?.opinions ?? [],
    );
  }
}
