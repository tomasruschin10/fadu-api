import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Action } from './action.entity';
import { Moment } from 'moment';

@Entity({ name: 'user_actions' })
export class UserAction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  user_id: number;

  @Column()
  action_id: number;

  @Column()
  points_earned: number;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Moment;

  @ManyToOne(() => User, user => user.userActions)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Action, action => action.userActions)
  @JoinColumn({ name: 'action_id' })
  action: Action;
}