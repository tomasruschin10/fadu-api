import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Subject } from './subject.entity';
import { SubjectCategory } from './subjectCategory.entity';

@Entity({ name: 'subject_count_requirements' })
export class SubjectCountRequirement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  subject_id: number;

  @Column({ type: 'enum', enum: ['min_count', 'min_credits'], default: 'min_count' })
  type: 'min_count' | 'min_credits';

  @Column({ type: 'int' })
  quantity: number;

  @Column({ type: 'enum', enum: ['career', 'category', 'any'], default: 'category' })
  scope: 'career' | 'category' | 'any';

  @Column({ type: 'int', nullable: true })
  category_id: number | null;

  @Column('json', { nullable: true })
  category_ids: number[] | null;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', nullable: true })
  updated_at: Date;

  @ManyToOne(() => Subject, { onDelete: 'CASCADE', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'subject_id', referencedColumnName: 'id' })
  subject: Subject;

  @ManyToOne(() => SubjectCategory, { onDelete: 'SET NULL', onUpdate: 'CASCADE' })
  @JoinColumn({ name: 'category_id', referencedColumnName: 'id' })
  category: SubjectCategory;
}
