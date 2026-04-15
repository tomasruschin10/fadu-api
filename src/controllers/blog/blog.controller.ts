import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiQuery } from "@nestjs/swagger";

import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { BlogService } from "./blog.service";
import { AiService } from "../ai/ai.service";
import {
  CreateBlogPostDto,
  GenerateBlogPostDto,
  UpdateBlogPostDto,
} from "./dto/BlogPostDto.dto";
import { Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { Faculty } from "src/models/faculty.entity";

@ApiTags("Blog")
@Controller("blog")
export class BlogController {
  constructor(
    private readonly service: BlogService,
    private readonly aiService: AiService,
    @Inject("FACULTY_REPOSITORY")
    private readonly facultyRepo: Repository<Faculty>,
  ) {}

  // -------- Public read endpoints --------

  @Get("posts")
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
    const parsedLimit = limit ? parseInt(limit, 10) : 10;
    const parsedOffset = offset ? parseInt(offset, 10) : 0;
    const parsedFaculty = facultyId ? parseInt(facultyId, 10) : undefined;
    const resolvedStatus =
      status === "draft" || status === "published"
        ? (status as "draft" | "published")
        : "published";

    const { data, total } = await this.service.listPublic({
      status: resolvedStatus,
      facultyId: parsedFaculty,
      limit: Number.isFinite(parsedLimit) ? parsedLimit : 10,
      offset: Number.isFinite(parsedOffset) ? parsedOffset : 0,
    });
    return {
      data,
      total,
      limit: parsedLimit,
      offset: parsedOffset,
    };
  }

  @Get("posts/:slug")
  async bySlug(@Param("slug") slug: string) {
    const post = await this.service.getBySlug(slug);
    const related = await this.service.listRelated(
      post.faculty_id,
      post.id,
      3,
    );
    return { post, related };
  }

  // -------- Admin mutations --------

  @UseGuards(JwtAuthGuard)
  @Post("posts")
  async create(@Body() body: CreateBlogPostDto) {
    return this.service.create(body);
  }

  @UseGuards(JwtAuthGuard)
  @Put("posts/:id")
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() body: UpdateBlogPostDto,
  ) {
    return this.service.update(id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete("posts/:id")
  async remove(@Param("id", ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  // -------- AI generation --------

  @UseGuards(JwtAuthGuard)
  @Post("generate-ai")
  async generateAi(@Body() body: GenerateBlogPostDto) {
    if (!body?.topic?.trim()) {
      throw new BadRequestException("topic is required");
    }
    let facultyName: string | null = null;
    if (body.faculty_id) {
      const faculty = await this.facultyRepo.findOne({
        where: { id: body.faculty_id },
      });
      facultyName = faculty?.title ?? null;
    }
    const generated = await this.aiService.generateBlogArticle(
      body.topic.trim(),
      facultyName,
      body.tone ?? "informativo",
    );
    // Returned as draft-ready payload. Admin edits from dashboard and publishes.
    return {
      draft: {
        title: generated.title,
        slug: generated.slug,
        excerpt: generated.excerpt,
        content: generated.content,
        faculty_id: body.faculty_id ?? null,
        seo_title: generated.seo_title,
        seo_description: generated.seo_description,
        status: "draft" as const,
      },
    };
  }
}
