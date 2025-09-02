import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { Moment } from 'moment';
import { Offer } from './offer.entity';
import { Advertisement } from './advertisement.entity';
import { RewardRequest } from './rewards-requests.entity';
import { RewardsRequestStatus } from '@/controllers/rewards-requests/enum/status.enum';
import { Faculty } from './faculty.entity';

@Entity({ name: 'rewards' })
export class Reward {

    @PrimaryGeneratedColumn()
    id: number

    @Column({unique: true})
    name: string

    @Column({ type: 'longtext' })
    description: string

    @Column()
    points_to_be_claimed: number

    @Column({ nullable: true, default: null })
    amount: number

    @Column({nullable:true, default: null, type: 'int'})
    faculty_id: number | null;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Moment

    @UpdateDateColumn({ type: "timestamp", nullable: true })
    updated_at: Moment

    @OneToMany(() => RewardRequest, rewardRequest => rewardRequest.reward, { cascade: true })
    @JoinColumn({
        name: 'id',
        referencedColumnName: 'reward_id'
    })
    rewardRequests: RewardRequest[];

    get amount_available(): number {
      if(!this.rewardRequests) return 0
    
      let notApprovedRequestsAmount = this.rewardRequests.filter(rewardRequest => rewardRequest.status !== RewardsRequestStatus.REJECTED);

      return this.amount - notApprovedRequestsAmount.length;
    }

    @ManyToOne(() => Faculty, faculty => faculty.rewards, { nullable: true })
    @JoinColumn({
        name: 'faculty_id',
        referencedColumnName: 'id'
    })
    faculty: Faculty;
}
