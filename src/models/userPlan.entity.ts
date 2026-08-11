import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Moment } from 'moment';
import { User } from './user.entity';
import { Career } from './career.entity';

@Entity({ name: 'user_plans' })
export class UserPlan {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  user_id: number;

  @Column()
  career_id: number;

  @Column({ nullable: true, type: 'varchar', length: 100 })
  name: string | null;

  @Column({ type: 'int' })
  target_years: number;

  @Column({ type: 'json' })
  approved_subject_ids: number[];

  @Column({ type: 'json' })
  plan_snapshot: object;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Moment;

  @UpdateDateColumn({ type: 'timestamp', nullable: true })
  updated_at: Moment;

  @ManyToOne(() => User, (user) => user.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: User;

  @ManyToOne(() => Career, (career) => career.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'career_id', referencedColumnName: 'id' })
  career: Career;
}
