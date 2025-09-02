import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Career } from './career.entity';
import { Faculty } from './faculty.entity';

@Entity({ name: 'events' })
export class Event {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'datetime' })
  date: Date;

  @Column({ type: 'text' })
  description: string;

  @Column({nullable:true, default: null, type: 'int'})
  faculty_id: number | null;

  @ManyToOne(() => Career, career => career.events, { nullable: true })
  @JoinColumn({ name: 'career_id' })
  career: Career;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @ManyToOne(() => Faculty, faculty => faculty.events, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'faculty_id',
      referencedColumnName: 'id'
    })
    faculty: Faculty;
}