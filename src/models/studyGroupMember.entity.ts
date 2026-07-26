import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity({ name: 'study_group_members' })
@Index('idx_sgm_group_user', ['group_id', 'user_id'], { unique: true })
@Index('idx_sgm_user', ['user_id'])
export class StudyGroupMember {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  group_id: number;

  @Column({ type: 'int' })
  user_id: number;

  @CreateDateColumn({ type: 'timestamp' })
  joined_at: Date;
}
