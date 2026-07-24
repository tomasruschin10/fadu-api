import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity({ name: "content_reports" })
@Index("idx_content_reports_reporter", ["reporter_id"])
@Index("idx_content_reports_content", ["content_type", "content_id"])
export class ContentReport {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  reporter_id: number;

  @Column({ type: "varchar", length: 20 })
  content_type: string; // 'post' | 'comment'

  @Column({ type: "int" })
  content_id: number;

  @Column({ type: "varchar", length: 100, nullable: true })
  reason: string | null;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;
}
