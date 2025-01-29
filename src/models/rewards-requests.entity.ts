import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { Moment } from 'moment';
import { Offer } from './offer.entity';
import { Advertisement } from './advertisement.entity';
import { Reward } from './rewards.entity';
import { User } from './user.entity';
import { RewardsRequestStatus } from 'src/controllers/rewards-requests/enum/status.enum';


@Entity({ name: 'rewards_requests' })
export class RewardRequest {

    @PrimaryGeneratedColumn()
    id: number

    @Column({
        type: 'enum',
        enum: RewardsRequestStatus,
        default: RewardsRequestStatus.PENDING
    })
    status: RewardsRequestStatus;

    @ManyToOne(() => Reward, reward => reward.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
    @JoinColumn({
        name: 'reward_id',
        referencedColumnName: 'id'
    })
    reward: Reward;

    @ManyToOne(() => User, user => user.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
    @JoinColumn({
        name: 'user_id',
        referencedColumnName: 'id'
    })
    user: User;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Moment

    @UpdateDateColumn({ type: "timestamp", nullable: true })
    updated_at: Moment
}
