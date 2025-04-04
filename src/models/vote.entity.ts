import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Post } from './post.entity';
import { Moment } from 'moment';

@Entity({ name: 'votes' })
export class Vote {
  @PrimaryGeneratedColumn()
  vote_id: number;

  @Column()
  post_id: number;

  @Column()
  user_id: number;

  @Column()
  vote_type: number;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Moment;

  @ManyToOne(() => User, user => user.votes)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Post, post => post.votes)
  @JoinColumn({ name: 'post_id' })
  post: Post;
}