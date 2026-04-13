import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from "typeorm";
import { Moment } from "moment";

@Entity({ name: "academic_events" })
@Index("idx_faculty_date", ["faculty_id", "start_date"])
export class AcademicEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  faculty_id: number;

  @Column({ type: "varchar", length: 255 })
  title: string;

  @Column({ type: "varchar", length: 50 })
  event_type: string;

  @Column({ type: "date" })
  start_date: string;

  @Column({ type: "date", nullable: true })
  end_date: string | null;

  @Column({ type: "text", nullable: true })
  description: string | null;

  @Column({ type: "varchar", length: 255, nullable: true })
  source_url: string | null;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Moment;

  @UpdateDateColumn({ type: "timestamp", nullable: true })
  updated_at: Moment;
}
