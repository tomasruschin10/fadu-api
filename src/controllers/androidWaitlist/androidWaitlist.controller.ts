import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiResponse } from "@nestjs/swagger";

import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { AndroidWaitlistRepository } from "src/modules/database/repositories/androidWaitlistRepository.service";
import { AndroidWaitlistDto } from "./dto/AndroidWaitlistDto.dto";

@ApiTags("AndroidWaitlist")
@Controller("android-waitlist")
export class AndroidWaitlistController {
  constructor(
    private readonly repo: AndroidWaitlistRepository,
  ) {}

  /** Public. Idempotent — returns 201 if newly created, 200 if already present. */
  @Post()
  @HttpCode(200)
  @ApiResponse({ status: 200, description: "Email registered" })
  async register(
    @Body() body: AndroidWaitlistDto,
  ): Promise<{ statusCode: number; created: boolean }> {
    const email = (body.email || "").trim().toLowerCase();
    const { created } = await this.repo.register(email);
    return {
      statusCode: created ? 201 : 200,
      created,
    };
  }

  @UseGuards(JwtAuthGuard)
  @Get("count")
  @ApiResponse({ status: 200, description: "Total users in the waitlist" })
  async count(): Promise<{ total: number }> {
    const total = await this.repo.count();
    return { total };
  }
}
