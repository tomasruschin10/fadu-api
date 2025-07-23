import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { Moment } from 'moment';
import { Image } from './image.entity';

@Entity({ name: 'faculties' })
export class Faculty {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ type: 'longtext' })
  description: string;

  @Column({ nullable: true })
  image_id: string;

  @ManyToOne(() => Image, image => image.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'image_id',
      referencedColumnName: 'id'
  })
  image: Image;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Moment;

  @UpdateDateColumn({ type: "timestamp", nullable: true })
  updated_at: Moment;

}