import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToOne, JoinColumn, OneToMany } from 'typeorm';
import { Moment } from 'moment';
import { UserAction } from './user-action.entity';
import { ActionType } from './action-type.entity';

@Entity({ name: 'actions' })
export class Action {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  action_type_id: number;

  @OneToOne(() => ActionType, actionType => actionType.action)
  @JoinColumn({ name: 'action_type_id' })
  type: ActionType;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Moment;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Moment;

  @OneToMany(() => UserAction, userAction => userAction.action)
  userActions: UserAction[];
}