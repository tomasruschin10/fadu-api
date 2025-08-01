
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { Moment } from 'moment';
import { Image } from './image.entity';
import { OfferCategory } from './offerCategory.entity';
import { Partner } from './partner.entity';
import { Career } from './career.entity';
import { UserInteraction } from './userInteraction.entity';
import { Faculty } from './faculty.entity';

@Entity({ name: 'offers' })
export class Offer {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: true, default: 0 })
    point: number;

    @Column({ nullable: true })
    title: string;

    @Column()
    offer_category_id: number;

    @Column({ nullable: true, type: 'longtext' })
    description: string;
    
    @Column({ nullable: true })
    url: string;

    @Column({nullable: true})
    career_id: number;

    @Column({nullable: true})
    partner_id: number;

    @Column({nullable: true})
    user_id: number;

    @Column({nullable: true})
    image_id: number;
    
    @Column({ nullable: true, default: false })
    approved: boolean

    @Column({nullable: true})
    name?:string;
    
    @Column({nullable: true})
    company?:string;
    
    @Column({nullable: true})
    phone?: string;

    @Column({nullable: true})
    email?: string

    @Column({nullable: true})
    start_date?: string

    @Column({nullable: true})
    end_date?: string

    @Column({ default: 0 })
    order: number

    @Column({nullable:true, default: null, type: 'int'})
    faculty_id: number | null;

    @CreateDateColumn({ type: "timestamp" })
    created_at: Moment

    @UpdateDateColumn({ type: "timestamp", nullable: true })
    updated_at: Moment

    //relations
    @ManyToOne(() => OfferCategory, offerCategory => offerCategory.id, { onDelete: 'CASCADE' })
    @JoinColumn({
        name: 'offer_category_id',
        referencedColumnName: 'id'
    })
    offerCategory: OfferCategory;

    @OneToMany(() => Image, image => image.offer, { onDelete: 'CASCADE' })
    images: Image[];

    @ManyToOne(() => Partner, partner => partner.id, { onDelete: 'CASCADE'})
    @JoinColumn({
        name: 'partner_id',
        referencedColumnName: 'id'
    })
    partner: Partner;

    @ManyToOne(() => Career, career => career.id, { onDelete: 'CASCADE' })
    @JoinColumn({
        name: 'career_id',
        referencedColumnName: 'id'
    })
    career: Career;

    @OneToMany(() => UserInteraction, interaction => interaction.offer, { onDelete: 'CASCADE' })
    interactions: UserInteraction[];

    @ManyToOne(() => Faculty, faculty => faculty.offers, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
    @JoinColumn({
        name: 'faculty_id',
        referencedColumnName: 'id'
    })
    faculty: Faculty;
}
