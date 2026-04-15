import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity({ name: "notification_log" })
@Index("idx_notif_log_user_sent", ["user_id", "sent_at"])
export class NotificationLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  user_id: number;

  @Column({ type: "varchar", length: 40 })
  type: string;

  @Column({ type: "int", nullable: true })
  reference_id: number | null;

  @Column({ type: "tinyint", default: 0 })
  was_push: number;

  @CreateDateColumn({ type: "timestamp", name: "sent_at" })
  sent_at: Date;
}
