import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Moment } from 'moment';
import { User } from './user.entity';
import { Promotion } from './promotion.entity';
import { Notice } from './notice.entity';
import { Advertisement } from './advertisement.entity';
import { Modal } from './modal.entity';

@Entity({ name: 'user_interactions' })
export class UserInteraction {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    user_id: number;

    @Column({ nullable: true })
    promotion_id: number;

    @Column({ nullable: true })
    news_id: number;

    @Column({ nullable: true })
    advertisement_id: number;

    @Column({ nullable: true })
    modal_id: number;

    @Column({ type: 'enum', enum: ['promotion', 'news', 'advertisement', 'modal'], nullable: false })
    content_type: string;

    @Column({ type: 'enum', enum: ['view', 'click', 'redeem'], default: 'view' })
    interaction_type: string;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Moment;

    // Relations
    @ManyToOne(() => User, user => user.interactions)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @ManyToOne(() => Promotion, promotion => promotion.interactions)
    @JoinColumn({ name: 'promotion_id' })
    promotion: Promotion;

    @ManyToOne(() => Notice, notice => notice.interactions)
    @JoinColumn({ name: 'news_id' })
    notice: Notice;

    @ManyToOne(() => Advertisement, advertisement => advertisement.interactions)
    @JoinColumn({ name: 'advertisement_id' })
    advertisement: Advertisement;

    @ManyToOne(() => Modal, modal => modal.interactions)
    @JoinColumn({ name:'modal_id' })
    modal: Modal;
}