import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity({ name: 'group_messages' })
@Index('idx_gm_group_created', ['group_id', 'created_at'])
@Index('idx_gm_user', ['user_id'])
export class GroupMessage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  group_id: number;

  @Column({ type: 'int' })
  user_id: number;

  @Column({ type: 'varchar', length: 2000 })
  body: string;

  @Column({ type: 'tinyint', default: 0 })
  hidden: number;

  @CreateDateColumn({ type: 'timestamp', precision: 6 })
  created_at: Date;
}
