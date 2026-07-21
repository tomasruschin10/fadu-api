import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'automated_campaigns' })
export class AutomatedCampaign {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'enum', enum: ['push', 'email', 'both'] })
  channel: 'push' | 'email' | 'both';

  @Column({ type: 'enum', enum: ['servicio', 'promocional'], default: 'servicio' })
  tipo: 'servicio' | 'promocional';

  @Column({ type: 'enum', enum: ['delay_after_signup', 'inactivity', 'fixed_date', 'manual'] })
  trigger_type: 'delay_after_signup' | 'inactivity' | 'fixed_date' | 'manual';

  @Column({ nullable: true })
  trigger_value: string;

  @Column({ type: 'text', nullable: true })
  extra_filters: string; // JSON: AudienceFiltersDto

  @Column({ nullable: true })
  push_title: string;

  @Column({ nullable: true })
  push_body: string;

  @Column({ nullable: true })
  push_deep_link: string;

  @Column({ nullable: true })
  email_subject: string;

  @Column({ type: 'mediumtext', nullable: true })
  email_html: string;

  @Column({ default: true })
  active: boolean;

  @Column({ default: 1 })
  max_sends_per_user: number;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;
}
