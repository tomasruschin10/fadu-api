import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { Moment } from 'moment';
import { Image } from './image.entity';
import { PromotionInteraction } from './promotionInteraction.entity';
import { Faculty } from './faculty.entity';

@Entity({ name: 'promotions' })
export class Promotion {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column({ type: 'longtext' })
    description: string;

    @Column()
    discount_percentage: number;

    @Column({ nullable: true })
    coupon_code: string;

    @Column({ nullable: true, type: 'timestamp' })
    featured_until: Date;

    @Column()
    start_date: Date;

    @Column()
    end_date: Date;

    @Column({ nullable: true })
    url: string;

    @Column()
    business_name: string;

    @Column({ nullable: true })
    image_id: number;

    @Column({ nullable: true })
    story_image_id: number;

    @Column({ default: 0 })
    order: number;

    @Column({ nullable: true })
    terms_conditions: string;

    @Column({ default: false })
    is_featured: boolean;

    @Column({nullable:true, default: null, type: 'int'})
    faculty_id: number | null;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Moment;

    @UpdateDateColumn({ type: "timestamp", nullable: true })
    updated_at: Moment;

    // Relation to Image
    @ManyToOne(() => Image, image => image.id, { onDelete: 'SET NULL' })
    @JoinColumn({
        name: 'image_id',
        referencedColumnName: 'id'
    })
    image: Image;

    @ManyToOne(() => Image, image => image.id, { onDelete: 'SET NULL' })
    @JoinColumn({
        name: 'story_image_id',
        referencedColumnName: 'id'
    })
    story_image: Image;

    @OneToMany(() => PromotionInteraction, interaction => interaction.promotion)
    interactions: PromotionInteraction[];

    @ManyToOne(() => Faculty, faculty => faculty.promotions, { onDelete: 'CASCADE', onUpdate: 'CASCADE'})
    @JoinColumn({
        name: 'faculty_id',
        referencedColumnName: 'id'
    })
    faculty: Faculty;
}