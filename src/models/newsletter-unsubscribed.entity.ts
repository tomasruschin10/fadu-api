import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity({ name: "newsletter_unsubscribed" })
@Index("uq_newsletter_unsub_email", ["email"], { unique: true })
export class NewsletterUnsubscribed {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255 })
  email: string;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;
}
