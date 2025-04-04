import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Post } from './post.entity';
import { Moment } from 'moment';
import { User } from './user.entity';

@Entity({ name: 'threads' })
export class Thread {
  @PrimaryGeneratedColumn()
  thread_id: number;

  @Column()
  name: string;

  @Column('text', { nullable: true })
  description: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Moment;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Moment;

  @OneToMany(() => Post, post => post.thread)
  posts: Post[];

  @ManyToOne(() => User, user => user.moderatedThreads, { nullable: true })
  @JoinColumn({ name: 'moderator_id' })
  moderator: User;

  @Column({ nullable: true })
  moderator_id: number;

  // Método para cálculo dinámico de posts
  async postsCount(): Promise<number> {
    return this.posts.length;
  }
}