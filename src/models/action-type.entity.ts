import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToOne } from 'typeorm';
import { Moment } from 'moment';
import { Action } from './action.entity';
import { ActionTypeEnum } from '../controllers/actionType/ActionType.enum';

@Entity({ name: 'action_types' })
export class ActionType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'enum',
    enum: ActionTypeEnum,
    unique: true
  })
  type: ActionTypeEnum;

  @Column({ unique: true })
  name: string;

  @Column()
  description: string;

  @Column()
  points: number;

  @Column({ default: true })
  is_active: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Moment;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Moment;

  @OneToOne(() => Action, action => action.type)
  action: Action;
}