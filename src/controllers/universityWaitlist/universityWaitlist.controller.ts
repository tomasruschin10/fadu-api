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

@ApiTags("UniversityWaitlist")
@Controller("university-waitlist")
export class UniversityWaitlistController {
  constructor(
    private readonly repo: UniversityWaitlistRepository,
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
}
