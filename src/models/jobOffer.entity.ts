import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from "typeorm";

export type JobOfferSource =
  | "google_jobs"
  | "linkedin"
  | "zonajobs"
  | "manual";

@Entity({ name: "job_offers" })
@Index("idx_job_offers_active_created", ["is_active", "created_at"])
@Index("unique_source", ["source", "source_id"], { unique: true })
export class JobOffer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255 })
  title: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  company: string | null;

  @Column({ type: "varchar", length: 255, nullable: true })
  location: string | null;

  @Column({ type: "text", nullable: true })
  description: string | null;

  @Column({ type: "varchar", length: 500 })
  url: string;

  @Column({
    type: "enum",
    enum: ["google_jobs", "linkedin", "zonajobs", "manual"],
  })
  source: JobOfferSource;

  @Column({ type: "varchar", length: 255, nullable: true })
  source_id: string | null;

  @Column({ type: "json", nullable: true })
  faculty_ids: number[] | null;

  @Column({ type: "json", nullable: true })
  career_ids: number[] | null;

  @Column({ type: "varchar", length: 500, nullable: true })
  company_logo_url: string | null;

  @Column({ type: "tinyint", default: 1 })
  is_active: number;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;

  @Column({ type: "timestamp", nullable: true, default: () => "CURRENT_TIMESTAMP" })
  last_seen_at: Date | null;
}
