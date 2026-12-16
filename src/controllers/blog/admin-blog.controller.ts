import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiQuery } from "@nestjs/swagger";

import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { BlogService } from "./blog.service";
import { UbaScraperService } from "./uba-scraper.service";
import { BlogAutopilotService } from "./blog-autopilot.service";
import { UpdateBlogPostDto } from "./dto/BlogPostDto.dto";
import { BlogPostRepository } from "src/modules/database/repositories/blogPostRepository.service";

/**
 * Admin-only CRUD under /admin/blog. The public facing controller at
 * /blog exposes reads. Creation is handled automatically by the UBA
 * scraper cron — admins only edit or delete.
 */
@ApiTags("AdminBlog")
@Controller("admin/blog")
@UseGuards(JwtAuthGuard)
export class AdminBlogController {
  constructor(
    private readonly service: BlogService,
    private readonly repo: BlogPostRepository,
    private readonly scraper: UbaScraperService,
    private readonly autopilot: BlogAutopilotService,
  ) {}

  /** List every post (draft + published) ordered by most recent first. */
  @Get()
  @ApiQuery({ name: "status", required: false })
  @ApiQuery({ name: "faculty_id", required: false })
  @ApiQuery({ name: "limit", required: false })
  @ApiQuery({ name: "offset", required: false })
  async list(
    @Query("status") status?: string,
    @Query("faculty_id") facultyId?: string,
    @Query("limit") limit?: string,
    @Query("offset") offset?: string,
  ) {
    const parsedLimit = limit ? parseInt(limit, 10) : 20;
    const parsedOffset = offset ? parseInt(offset, 10) : 0;
    const parsedFaculty = facultyId ? parseInt(facultyId, 10) : undefined;
    const resolvedStatus =
      status === "draft" || status === "published"
        ? (status as "draft" | "published")
        : undefined;

    const { data, total } = await this.repo.list({
      status: resolvedStatus,
      facultyId: parsedFaculty,
      limit: parsedLimit,
      offset: parsedOffset,
    });
    return { data, total, limit: parsedLimit, offset: parsedOffset };
  }

  @Patch(":id")
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() body: UpdateBlogPostDto,
  ) {
    return this.service.update(id, body);
  }

  @Delete(":id")
  async remove(@Param("id", ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  /** Force a manual run of the UBA news scraper. */
  @Post("scrape/run")
  async forceScrape() {
    return this.scraper.runOnce("manual");
  }

  /** Publica ya la próxima nota del piloto automático. */
  @Post("autopilot/run")
  async forceAutopilot() {
    return this.autopilot.runOnce("manual");
  }
}
