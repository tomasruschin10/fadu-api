import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity({ name: 'campaign_sends' })
export class CampaignSend {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  campaign_id: number;

  @Column()
  user_id: number;

  @Column({ type: 'enum', enum: ['push', 'email'] })
  channel: 'push' | 'email';

  @CreateDateColumn({ type: 'timestamp' })
  sent_at: Date;
}
