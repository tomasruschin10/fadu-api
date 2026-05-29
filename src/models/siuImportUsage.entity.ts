import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { Moment } from "moment";

@Entity({ name: "siu_import_usage" })
export class SiuImportUsage {
  @PrimaryColumn({ type: "int" })
  user_id: number;

  @Column({ type: "int", default: 0 })
  count_lifetime: number;

  @Column({ type: "int", default: 0 })
  count_today: number;

  @Column({ type: "timestamp", nullable: true, default: null })
  last_reset_at: Moment | null;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Moment;

  @UpdateDateColumn({ type: "timestamp" })
  updated_at: Moment;
}
