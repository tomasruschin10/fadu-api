import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity({ name: "weekly_push_log" })
@Index("uq_weekly_push_user_week", ["user_id", "week_start"], { unique: true })
export class WeeklyPushLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  user_id: number;

  @Column({ type: "date" })
  week_start: string;

  @Column({ type: "int", default: 0 })
  push_count: number;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;
}
