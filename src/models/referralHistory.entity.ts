import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { Moment } from 'moment';
import { User } from "./user.entity";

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

  @ManyToOne(() => User, user => user.referralHistory)
  @JoinColumn({
      name: 'token',
      referencedColumnName: 'referral_token'
  })
  user: User;
}
