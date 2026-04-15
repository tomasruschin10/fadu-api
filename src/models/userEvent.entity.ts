import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from "typeorm";
import { Moment } from "moment";

export type UserEventType =
  | "parcial"
  | "tp"
  | "final"
  | "estudio"
  | "cursada"
  | "otro";

@Entity({ name: "user_events" })
@Index("idx_user_events_user_date", ["user_id", "event_date"])
export class UserEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  user_id: number;

  @Column({ type: "varchar", length: 255 })
  title: string;

  @Column({
    type: "enum",
    enum: ["parcial", "tp", "final", "estudio", "cursada", "otro"],
  })
  type: UserEventType;

  @Column({ type: "int", nullable: true })
  subject_id: number | null;

  @Column({ type: "date" })
  event_date: string;

  @Column({ type: "time", nullable: true })
  event_time: string | null;

  @Column({ type: "text", nullable: true })
  notes: string | null;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Moment;

  @UpdateDateColumn({ type: "timestamp", nullable: true })
  updated_at: Moment;
}
