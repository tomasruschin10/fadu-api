import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from "typeorm";

export type ChairSuggestionStatus = "pending" | "approved" | "rejected";

@Entity({ name: "chair_suggestions" })
@Index("idx_chair_subject_status", ["subject_id", "status"])
@Index("idx_chair_status", ["status"])
@Index("idx_chair_user", ["created_by"])
export class ChairSuggestion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  subject_id: number;

  @Column({ type: "varchar", length: 100 })
  name: string;

  @Column({
    type: "enum",
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  })
  status: ChairSuggestionStatus;

  @Column({ type: "int" })
  created_by: number;

  @Column({ type: "int", nullable: true })
  reviewed_by: number | null;

  @Column({ type: "varchar", length: 100, nullable: true })
  admin_name: string | null;

  @Column({ type: "varchar", length: 255, nullable: true })
  reject_reason: string | null;

  @Column({ type: "varchar", length: 500, nullable: true })
  source_url: string | null;

  @Column({ type: "varchar", length: 50, nullable: true })
  source: string | null;

  @Column({
    type: "enum",
    enum: ["high", "medium", "low"],
    nullable: true,
  })
  confidence: "high" | "medium" | "low" | null;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;

  @Column({ type: "timestamp", nullable: true })
  reviewed_at: Date | null;
}
