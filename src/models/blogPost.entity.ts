import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from "typeorm";

export type BlogPostStatus = "draft" | "published";

@Entity({ name: "blog_posts" })
@Index("uq_blog_posts_slug", ["slug"], { unique: true })
@Index("idx_blog_status_published", ["status", "published_at"])
@Index("idx_blog_faculty", ["faculty_id"])
export class BlogPost {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255 })
  title: string;

  @Column({ type: "varchar", length: 255 })
  slug: string;

  @Column({ type: "text", nullable: true })
  excerpt: string | null;

  @Column({ type: "longtext" })
  content: string;

  @Column({ type: "varchar", length: 500, nullable: true })
  cover_image_url: string | null;

  @Column({ type: "varchar", length: 500, nullable: true })
  source_url: string | null;

  @Column({ type: "int", nullable: true })
  faculty_id: number | null;

  @Column({ type: "varchar", length: 100, default: "Muy App" })
  author: string;

  @Column({
    type: "enum",
    enum: ["draft", "published"],
    default: "draft",
  })
  status: BlogPostStatus;

  @Column({ type: "timestamp", nullable: true })
  published_at: Date | null;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamp", nullable: true })
  updated_at: Date | null;

  @Column({ type: "varchar", length: 255, nullable: true })
  seo_title: string | null;

  @Column({ type: "varchar", length: 255, nullable: true })
  seo_description: string | null;

  @Column({ type: "int", default: 0 })
  like_count: number;
}
