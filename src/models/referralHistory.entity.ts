import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { Moment } from 'moment';

@Entity({ name: 'referral_history' })
export class ReferralHistory {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  token: string

  @Column()
  phoneId: string

  @CreateDateColumn({ type: "timestamp" })
  created_at: Moment

  @UpdateDateColumn({ type: "timestamp", nullable: true })
  updated_at: Moment
}
