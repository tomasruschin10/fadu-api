import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { BlogPost, BlogPostStatus } from "../../../models/blogPost.entity";

export type BlogListFilter = {
  status?: BlogPostStatus;
  facultyId?: number;
  limit?: number;
  offset?: number;
};

@Injectable()
export class BlogPostRepository {
  constructor(
    @Inject("BLOG_POST_REPOSITORY")
    private repo: Repository<BlogPost>,
  ) {}

  async list(
    filter: BlogListFilter,
  ): Promise<{ data: BlogPost[]; total: number }> {
    const limit = Math.min(50, Math.max(1, filter.limit ?? 10));
    const offset = Math.max(0, filter.offset ?? 0);
    const qb = this.repo
      .createQueryBuilder("p")
      .orderBy("p.published_at", "DESC")
      .addOrderBy("p.created_at", "DESC")
      .skip(offset)
      .take(limit);

    if (filter.status) {
      qb.andWhere("p.status = :status", { status: filter.status });
    }
    if (filter.facultyId) {
      qb.andWhere("p.faculty_id = :facultyId", {
        facultyId: filter.facultyId,
      });
    }
    const [data, total] = await qb.getManyAndCount();
    return { data, total };
  }

  async getBySlug(slug: string): Promise<BlogPost | null> {
    return this.repo.findOne({ where: { slug } });
  }

  async getById(id: number): Promise<BlogPost | null> {
    return this.repo.findOne({ where: { id } });
  }

  async getBySourceUrl(sourceUrl: string): Promise<BlogPost | null> {
    return this.repo.findOne({ where: { source_url: sourceUrl } });
  }

  async create(data: Partial<BlogPost>): Promise<BlogPost> {
    const entity = this.repo.create(data);
    return this.repo.save(entity);
  }

  async update(
    id: number,
    data: Partial<BlogPost>,
  ): Promise<BlogPost | null> {
    await this.repo.update(id, data);
    return this.repo.findOne({ where: { id } });
  }

  async delete(id: number): Promise<number> {
    const res = await this.repo.delete(id);
    return res.affected ?? 0;
  }

  async slugExists(slug: string, excludeId?: number): Promise<boolean> {
    const existing = await this.repo.findOne({ where: { slug } });
    if (!existing) return false;
    if (excludeId && existing.id === excludeId) return false;
    return true;
  }

  async listRelated(
    facultyId: number | null,
    excludeId: number,
    limit = 3,
  ): Promise<BlogPost[]> {
    const qb = this.repo
      .createQueryBuilder("p")
      .where("p.status = :status", { status: "published" })
      .andWhere("p.id != :excludeId", { excludeId })
      .orderBy("p.published_at", "DESC")
      .take(limit);
    if (facultyId) {
      qb.andWhere("p.faculty_id = :facultyId", { facultyId });
    }
    return qb.getMany();
  }
}
