import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { BlogPostRepository } from "src/modules/database/repositories/blogPostRepository.service";
import { BlogPost } from "src/models/blogPost.entity";
import {
  CreateBlogPostDto,
  UpdateBlogPostDto,
} from "./dto/BlogPostDto.dto";

function slugify(input: string): string {
  return (input || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

@Injectable()
export class BlogService {
  constructor(private readonly repo: BlogPostRepository) {}

  async getById(id: number) {
    return this.repo.getById(id);
  }

  async listPublic(params: {
    status?: "draft" | "published";
    facultyId?: number;
    limit?: number;
    offset?: number;
  }) {
    return this.repo.list({
      status: params.status ?? "published",
      facultyId: params.facultyId,
      limit: params.limit ?? 10,
      offset: params.offset ?? 0,
    });
  }

  async getBySlug(slug: string): Promise<BlogPost> {
    const post = await this.repo.getBySlug(slug);
    if (!post) throw new NotFoundException("post not found");
    return post;
  }

  async listRelated(
    facultyId: number | null,
    excludeId: number,
    limit = 3,
  ) {
    return this.repo.listRelated(facultyId, excludeId, limit);
  }

  async create(dto: CreateBlogPostDto): Promise<BlogPost> {
    const baseSlug = dto.slug?.trim() || slugify(dto.title);
    if (!baseSlug) {
      throw new BadRequestException("title must produce a valid slug");
    }
    const slug = await this.ensureUniqueSlug(baseSlug);

    const publishing = dto.status === "published";
    return this.repo.create({
      title: dto.title.trim(),
      slug,
      excerpt: dto.excerpt ?? null,
      content: dto.content,
      cover_image_url: dto.cover_image_url ?? null,
      faculty_id: dto.faculty_id ?? null,
      author: dto.author ?? "Muy App",
      status: dto.status ?? "draft",
      published_at: publishing ? new Date() : null,
      seo_title: dto.seo_title ?? null,
      seo_description: dto.seo_description ?? null,
    });
  }

  async update(id: number, dto: UpdateBlogPostDto): Promise<BlogPost> {
    const existing = await this.repo.getById(id);
    if (!existing) throw new NotFoundException("post not found");

    const patch: Partial<BlogPost> = {};
    if (typeof dto.title === "string") patch.title = dto.title.trim();
    if (typeof dto.excerpt !== "undefined") patch.excerpt = dto.excerpt ?? null;
    if (typeof dto.content === "string") patch.content = dto.content;
    if (typeof dto.cover_image_url !== "undefined") {
      patch.cover_image_url = dto.cover_image_url ?? null;
    }
    if (typeof dto.faculty_id !== "undefined") {
      patch.faculty_id = dto.faculty_id ?? null;
    }
    if (typeof dto.author === "string") patch.author = dto.author;
    if (typeof dto.seo_title !== "undefined") {
      patch.seo_title = dto.seo_title ?? null;
    }
    if (typeof dto.seo_description !== "undefined") {
      patch.seo_description = dto.seo_description ?? null;
    }
    if (typeof dto.slug === "string") {
      const cleaned = slugify(dto.slug);
      if (cleaned && cleaned !== existing.slug) {
        patch.slug = await this.ensureUniqueSlug(cleaned, existing.id);
      }
    }
    if (typeof dto.status !== "undefined") {
      patch.status = dto.status;
      if (dto.status === "published" && existing.status !== "published") {
        patch.published_at = new Date();
      }
    }

    const updated = await this.repo.update(id, patch);
    return updated!;
  }

  async remove(id: number): Promise<{ statusCode: number; message: string }> {
    const existing = await this.repo.getById(id);
    if (!existing) throw new NotFoundException("post not found");
    await this.repo.delete(id);
    return { statusCode: 200, message: "removed" };
  }

  private async ensureUniqueSlug(
    base: string,
    excludeId?: number,
  ): Promise<string> {
    let candidate = base;
    let counter = 1;
    while (await this.repo.slugExists(candidate, excludeId)) {
      counter += 1;
      candidate = `${base}-${counter}`;
      if (counter > 50) break;
    }
    return candidate;
  }
}
