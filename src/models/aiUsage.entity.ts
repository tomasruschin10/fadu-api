import {
  Entity,
  Column,
  PrimaryColumn,
  UpdateDateColumn,
} from "typeorm";
import { Moment } from "moment";

@Entity({ name: "ai_usage" })
export class AiUsage {
  @PrimaryColumn({ type: "int" })
  user_id: number;

  @Column({ type: "int", default: 0 })
  count: number;

  @UpdateDateColumn({ type: "timestamp" })
  updated_at: Moment;
}
