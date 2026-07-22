import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'email_queue' })
export class EmailQueue {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  subject: string;

  @Column({ type: 'mediumtext' })
  html_content: string;

  @Column({ default: 'servicio' })
  tipo: string;

  @Column({ type: 'mediumtext' })
  remaining_recipients: string; // JSON: Array<{ userId: number; email: string; name: string }>

  @Column({ default: 300 })
  batch_size: number;

  @Column({ type: 'enum', enum: ['pending', 'completed', 'failed', 'cancelled'], default: 'pending' })
  status: 'pending' | 'completed' | 'failed' | 'cancelled';

  @Column({ nullable: true })
  created_by: number;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;
}
