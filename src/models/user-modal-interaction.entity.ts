import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Moment } from 'moment';
import { User } from './user.entity';
import { Modal } from './modal.entity';

@Entity({name:'user_modal_interactions'})
export class UserModalInteraction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  user_id: number;

  @Column()
  modal_id: number;

  @CreateDateColumn({type: "timestamp"})
  last_viewed: Moment;

  @ManyToOne(() => User, user => user.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'user_id',
      referencedColumnName: 'id'
  })
  user: User;

  @ManyToOne(() => Modal, modal => modal.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'modal_id',
      referencedColumnName: 'id'
  })
  modal: Modal;
}