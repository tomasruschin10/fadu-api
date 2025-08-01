import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Moment } from 'moment';
import { Image } from './image.entity';
import { Career } from './career.entity';
import { UserInteraction } from './userInteraction.entity';
import { Faculty } from './faculty.entity';

@Entity({name:'modals'})
export class Modal {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column({ nullable: true })
  link: string;

  @Column({ nullable: true })
  image_id: number;

  @Column({ nullable: true })
  icon_type: string;

  @Column({ default: true })
  is_active: boolean;

  @Column({ nullable: true })
  career_id: number;

  @Column({ type: 'datetime', nullable: true })
  date_start: Date;

  @Column({ type: 'datetime', nullable: true })
  date_end: Date;

  @Column({ default: 0 })
  display_frequency: number; // 0 = always, 1 = once per session, 2 = once per day.

  @Column({nullable:true, default: null, type: 'int'})
  faculty_id: number | null;

  @CreateDateColumn({type: "timestamp"})
  created_at: Moment

  @UpdateDateColumn({type: "timestamp", nullable: true})
  updated_at: Moment

  @ManyToOne(() => Image, image => image.id, {onDelete: 'SET NULL', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'image_id',
      referencedColumnName: 'id'
  })
  image: Image;

  @ManyToOne(() => Career, career => career.id, {onDelete: 'SET NULL', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'career_id',
      referencedColumnName: 'id'
  })
  career: Career;

  @OneToMany(() => UserInteraction, interaction => interaction.modal, { onDelete: 'CASCADE' })
  interactions: UserInteraction[];

  @ManyToOne(() => Faculty, faculty => faculty.modals, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'faculty_id',
      referencedColumnName: 'id'
  })
  faculty: Faculty;
}