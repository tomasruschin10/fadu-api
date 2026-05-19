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

  // -------- Like endpoint (before :slug so "123/like" doesn't match :slug) --------

  @UseGuards(JwtAuthGuard)
  @Post(":id/like")
  async likePost(@Param("id", ParseIntPipe) id: number) {
    const post = await this.service.getById(id);
    if (!post) return { statusCode: 404, message: "post not found" };
    const current = (post as any).like_count ?? 0;
    await this.service.update(id, { like_count: current + 1 } as any);
    return { statusCode: 200, like_count: current + 1 };
  }

  // -------- Public read endpoints --------
  // NOTE: route order matters. Static segments (posts, generate-ai) must be
  // declared BEFORE the parameterized @Get(":slug") alias, otherwise Nest
  // would match "posts" as a slug value.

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
    return this.runList(status, facultyId, limit, offset);
  }

  @Get("posts/:slug")
  async bySlugLegacy(@Param("slug") slug: string) {
    return this.runBySlug(slug);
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

  // -------- Public read endpoints (new, canonical paths) --------
  // Registered LAST so the literal segments above ("posts", "generate-ai")
  // win on routes like /blog/posts — otherwise @Get(":slug") would capture
  // the literal "posts" as a slug value.

  @Get()
  @ApiQuery({ name: "status", required: false })
  @ApiQuery({ name: "faculty_id", required: false })
  @ApiQuery({ name: "limit", required: false })
  @ApiQuery({ name: "offset", required: false })
  async listRoot(
    @Query("status") status?: string,
    @Query("faculty_id") facultyId?: string,
    @Query("limit") limit?: string,
    @Query("offset") offset?: string,
  ) {
    return this.runList(status, facultyId, limit, offset);
  }

  @Get(":slug")
  async bySlug(@Param("slug") slug: string) {
    return this.runBySlug(slug);
  }

  // -------- Shared handlers ----------------------------------------------

  private async runList(
    status?: string,
    facultyId?: string,
    limit?: string,
    offset?: string,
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

  private async runBySlug(slug: string) {
    const post = await this.service.getBySlug(slug);
    const related = await this.service.listRelated(
      post.faculty_id,
      post.id,
      3,
    );
    return { post, related };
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
      body.context,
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
