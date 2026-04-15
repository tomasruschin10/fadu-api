import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from "typeorm";

export type InAppNotificationType =
  | "academic"
  | "material"
  | "opinion"
  | "job"
  | "personal"
  | "manual";

@Entity({ name: "in_app_notifications" })
@Index("idx_in_app_user_created", ["user_id", "created_at"])
@Index("idx_in_app_user_unread", ["user_id", "read"])
export class InAppNotification {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  user_id: number;

  @Column({ type: "varchar", length: 255 })
  title: string;

  @Column({ type: "text" })
  body: string;

  @Column({
    type: "enum",
    enum: ["academic", "material", "opinion", "job", "personal", "manual"],
  })
  type: InAppNotificationType;

  @Column({ type: "int", nullable: true })
  reference_id: number | null;

  @Column({ type: "tinyint", default: 0 })
  read: number;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;
}
