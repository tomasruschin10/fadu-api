import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index } from 'typeorm';
import { Moment } from 'moment';

@Entity({ name: 'resource_reports' })
@Index('uq_resource_user', ['resource_id', 'user_id'], { unique: true })
export class ResourceReport {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  resource_id: number;

  @Column({ type: 'int' })
  user_id: number;

  @Column({ type: 'varchar', length: 50 })
  reason: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Moment;
}
