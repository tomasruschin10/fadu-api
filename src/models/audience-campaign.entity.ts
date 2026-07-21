import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity({ name: 'audience_campaigns' })
export class AudienceCampaign {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: ['push', 'email'] })
  channel: 'push' | 'email';

  @Column({ nullable: true })
  tipo: string;

  @Column({ type: 'text' })
  filters_json: string;

  @Column({ default: 0 })
  recipient_count: number;

  @Column({ default: 0 })
  success_count: number;

  @Column({ default: 0 })
  fail_count: number;

  @Column({ nullable: true })
  sent_by: number;

  @Column({ default: false })
  dry_run: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;
}
