import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Moment } from 'moment';
import { User } from './user.entity';
import { Promotion } from './promotion.entity';

@Entity({ name: 'promotion_interactions' })
export class PromotionInteraction {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    user_id: number;

    @Column()
    promotion_id: number;

    @Column({ type: 'enum', enum: ['view', 'click', 'redeem'], default: 'view' })
    interaction_type: string;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Moment;

    // Relations
    @ManyToOne(() => User, user => user.promotionInteractions)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @ManyToOne(() => Promotion, promotion => promotion.interactions)
    @JoinColumn({ name: 'promotion_id' })
    promotion: Promotion;
}