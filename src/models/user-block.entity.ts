import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Unique,
  Index,
} from 'typeorm';

@Entity({ name: 'user_blocks' })
@Unique('uq_user_blocks', ['blocker_id', 'blocked_id'])
@Index('idx_user_blocks_blocker', ['blocker_id'])
@Index('idx_user_blocks_blocked', ['blocked_id'])
export class UserBlock {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  blocker_id: number;

  @Column({ type: 'int' })
  blocked_id: number;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
