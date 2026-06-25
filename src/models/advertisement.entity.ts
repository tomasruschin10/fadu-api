
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { Moment } from 'moment';
import { Image } from './image.entity';
import { Career } from './career.entity';
import { Partner } from './partner.entity';
import { UserInteraction } from './userInteraction.entity';
import { Promotion } from './promotion.entity';
import { Faculty } from './faculty.entity';

@Entity({name:'advertisements'})
export class Advertisement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({nullable: true})
  career_id: number;

  @Column({nullable: true})
  promotion_id: number;

  @Column({nullable: false, default: 'titulo default'})
  title: string;

  @Column()
  partner_id: number;

  @Column()
  image_id: number;

  @Column({ nullable: true })
  story_image_id: number;

  @Column()
  url: string;

  @Column({nullable: true})
  key: string;

  @Column({type: 'datetime'})
  date_start: Date;

  @Column({type: 'datetime'})
  date_end: Date;

  @Column({default: 0})
  order: number;

  @Column({nullable:true, default: null, type: 'int'})
  faculty_id: number | null;

  @CreateDateColumn({type: "timestamp"})
  created_at: Moment

  @UpdateDateColumn({type: "timestamp", nullable: true})
  updated_at: Moment

  //relations
  @ManyToOne(() => Image, image => image.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'image_id',
      referencedColumnName: 'id'
  })
  image: Image;

  @ManyToOne(() => Image, image => image.id, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'story_image_id', referencedColumnName: 'id' })
  story_image: Image;

  @ManyToOne(() => Career, career => career.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'career_id',
      referencedColumnName: 'id'
  })
  career: Career;

    @ManyToOne(() => Promotion, promotion => promotion.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
    @JoinColumn({
        name: 'promotion_id',
        referencedColumnName: 'id'
    })
    promotion: Promotion;

  @ManyToOne(() => Partner, partner => partner.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'partner_id',
      referencedColumnName: 'id'
  })
  partner: Partner;

  @OneToMany(() => UserInteraction, interaction => interaction.advertisement, { onDelete: 'CASCADE' })
  interactions: UserInteraction[];

  @ManyToOne(() => Faculty, faculty => faculty.advertisements, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'faculty_id',
      referencedColumnName: 'id'
  })
  faculty: Faculty;
}
