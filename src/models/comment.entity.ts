import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Post } from './post.entity';
import { Moment } from 'moment';

@Entity({ name: 'comments' })
export class Comment {
  @PrimaryGeneratedColumn()
  comment_id: number;

  @Column()
  post_id: number;

  @Column()
  user_id: number;

  @Column('text')
  content: string;

  @Column({ default: false })
  is_deleted: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Moment;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Moment;

  @ManyToOne(() => User, user => user.comments)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Post, post => post.comments)
  @JoinColumn({ name: 'post_id' })
  post: Post;
}