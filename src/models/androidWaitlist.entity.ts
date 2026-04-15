import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity({ name: "android_waitlist" })
@Index("uq_android_waitlist_email", ["email"], { unique: true })
export class AndroidWaitlist {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255 })
  email: string;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Date;
}
