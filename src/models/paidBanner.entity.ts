
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { Moment } from 'moment';
import { Image } from './image.entity';
import { Career } from './career.entity';
import { Faculty } from './faculty.entity';
import { BannerLocation } from '@/controllers/paidBanner/paidBanner.enum';
import { UserInteraction } from './userInteraction.entity';


@Entity({name:'paid_banners'})
export class PaidBanner {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  image_id: number;

  @Column()
  url: string;

  @Column({
    type: 'enum',
    enum: BannerLocation,
    default: BannerLocation.ALL
  })
  location: BannerLocation;

  @Column({type: 'datetime'})
  date_start: Date;

  @Column({type: 'datetime'})
  date_end: Date;

  @Column({default: 0})
  order: number;

  @Column({nullable: true, default: null, type: 'int'})
  faculty_id: number | null;

  @Column({nullable: true, default: null, type: 'int'})
  career_id: number | null;

  @CreateDateColumn({type: "timestamp"})
  created_at: Moment;

  @UpdateDateColumn({type: "timestamp", nullable: true})
  updated_at: Moment;

  // Relations
  @ManyToOne(() => Image, image => image.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
    name: 'image_id',
    referencedColumnName: 'id'
  })
  image: Image;

  @ManyToOne(() => Faculty, faculty => faculty.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
    name: 'faculty_id',
    referencedColumnName: 'id'
  })
  faculty: Faculty;

  @ManyToOne(() => Career, career => career.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
    name: 'career_id',
    referencedColumnName: 'id'
  })
  career: Career;

  @OneToMany(() => UserInteraction, interaction => interaction.banner, { onDelete: 'CASCADE' })
  interactions: UserInteraction[];
}
