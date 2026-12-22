import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity({ name: "university_waitlist" })
@Index("uq_university_waitlist_email_uni", ["email", "university_slug"], { unique: true })
@Index("idx_university_waitlist_uni", ["university_slug"])
export class UniversityWaitlist {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255 })
  email: string;

  @Column({ type: "varchar", length: 64 })
  university_slug: string;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;
}
