import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { Moment } from 'moment';
import { Offer } from './offer.entity';
import { Advertisement } from './advertisement.entity';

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

    @CreateDateColumn({ type: "timestamp" })
    created_at: Moment

    @UpdateDateColumn({ type: "timestamp", nullable: true })
    updated_at: Moment

}
