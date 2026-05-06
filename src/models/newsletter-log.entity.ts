import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from "typeorm";

@Entity({ name: "newsletter_logs" })
export class NewsletterLog {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn({ type: "timestamp" })
  sent_at: Date;

  @Column({ type: "int", default: 0 })
  recipients_count: number;

  @Column({ type: "int", default: 0 })
  success_count: number;

  @Column({ type: "int", default: 0 })
  fail_count: number;

  @Column({ type: "varchar", length: 500, nullable: true })
  content_preview: string | null;
}
