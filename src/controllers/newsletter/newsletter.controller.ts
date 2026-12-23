import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import { ApiTags, ApiResponse } from "@nestjs/swagger";

import { NewsletterRepository } from "src/modules/database/repositories/newsletterRepository.service";
import { SubscribeNewsletterDto } from "./dto/NewsletterDto.dto";

@ApiTags("Newsletter")
@Controller("newsletter")
export class NewsletterController {
  constructor(private readonly repo: NewsletterRepository) {}

  /** Public. Idempotent. */
  @Post()
  @HttpCode(200)
  @ApiResponse({ status: 200, description: "Email subscribed to newsletter" })
  async subscribe(
    @Body() body: SubscribeNewsletterDto,
  ): Promise<{ statusCode: number; created: boolean }> {
    const email = (body.email || "").trim().toLowerCase();
    const source = (body.source || "unknown").trim().toLowerCase();
    const path = (body.path || "").trim().slice(0, 255) || null;
    const { created } = await this.repo.subscribe(email, source, path);
    return { statusCode: created ? 201 : 200, created };
  }
}
