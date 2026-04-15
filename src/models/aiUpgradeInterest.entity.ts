import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity({ name: "ai_upgrade_interest" })
@Index("idx_ai_upgrade_user", ["user_id"])
export class AiUpgradeInterest {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  user_id: number;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;
}
