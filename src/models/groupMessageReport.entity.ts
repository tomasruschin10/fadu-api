import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index } from 'typeorm';

@Entity({ name: 'group_message_reports' })
@Index('uq_gmr_message_user', ['message_id', 'user_id'], { unique: true })
export class GroupMessageReport {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  message_id: number;

  @Column({ type: 'int' })
  user_id: number;

  @Column({ type: 'varchar', length: 50 })
  reason: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
