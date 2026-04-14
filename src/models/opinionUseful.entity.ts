import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from "typeorm";
import { Moment } from "moment";

@Entity({ name: "opinion_useful" })
@Index("uq_opinion_user_useful", ["opinion_id", "user_id"], { unique: true })
export class OpinionUseful {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  opinion_id: number;

  @Column({ type: "int" })
  user_id: number;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Moment;
}
