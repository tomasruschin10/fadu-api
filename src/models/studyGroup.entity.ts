import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity({ name: 'study_groups' })
@Index('idx_study_groups_subject_semester', ['subject_id', 'semester'], { unique: true })
export class StudyGroup {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  subject_id: number;

  @Column({ type: 'varchar', length: 10 })
  semester: string; // e.g. '2025-1', '2025-2'

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
