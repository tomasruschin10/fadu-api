import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "scheduled_push_notifications" })
export class ScheduledPushNotification {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  title: string;

  @Column({type: 'longtext'})
  description: string;

  @Column({ nullable: true })
  date: string;

  @Column({ default: false })
  sent: boolean;
}
