import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from "typeorm";
import { Moment } from "moment";

@Entity({ name: "opinion_reports" })
@Index("uq_opinion_user", ["opinion_id", "user_id"], { unique: true })
export class OpinionReport {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  opinion_id: number;

  @Column({ type: "int" })
  user_id: number;

  @Column({ type: "varchar", length: 50 })
  reason: string;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Moment;
}
