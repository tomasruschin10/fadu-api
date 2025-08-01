import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { Moment } from 'moment';
import { Career } from './career.entity';
import { Subject } from './subject.entity';
import { Faculty } from './faculty.entity';

@Entity({name:'subject_categories'})
export class SubjectCategory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  career_id: number;

  @Column({type: "numeric", default: 0 })
  year: number;

  @Column({nullable:true, default: null, type: 'int'})
  faculty_id: number | null;

  @CreateDateColumn({type: "timestamp"})
  created_at: Moment

  @UpdateDateColumn({type: "timestamp", nullable: true})
  updated_at: Moment

  //relations

  @ManyToOne(() => Career, career => career.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'career_id',
      referencedColumnName: 'id'
  })
  career: Career;

  @OneToMany(() => Subject, subject => subject.subjectCategory ,{cascade: true})
  @JoinColumn({
      name: 'id',
      referencedColumnName: 'subject_category_id'
  })
  subject: Subject[];

  @ManyToOne(() => Faculty, faculty => faculty.subjectsCategories, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'faculty_id',
      referencedColumnName: 'id'
  })
  faculty: Faculty;
}