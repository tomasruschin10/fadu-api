import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Comment } from './comment.entity';
import { Vote } from './vote.entity';
import { Moment } from 'moment';
import { Thread } from './thread.entity';
import { Image } from './image.entity';

@Entity({ name: 'posts' })
export class Post {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  user_id: number;

  @Column()
  title: string;

  @Column('text')
  content: string;

  @Column({ default: false })
  is_pinned: boolean;

  @Column({ default: false })
  is_deleted: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Moment;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Moment;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  last_activity_at: Moment;

  @ManyToOne(() => User, user => user.posts)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column()
  thread_id: number;

  @ManyToOne(() => Thread, thread => thread.posts)
  @JoinColumn({ name: 'thread_id' })
  thread: Thread;

  @OneToMany(() => Comment, comment => comment.post)
  comments: Comment[];

  @OneToMany(() => Vote, vote => vote.post)
  votes: Vote[];

  @Column({ nullable: true })
  image_id: number;

  @ManyToOne(() => Image, image => image.posts, { nullable: true })
  @JoinColumn({ name: 'image_id' })
  image: Image;

  @Column({ default: false })
  is_published: boolean;

  // Métodos para cálculo dinámico
  async commentsCount(): Promise<number> {
    if (Array.isArray(this.comments)) {
      // Si los comentarios ya están cargados, filtramos y contamos en memoria
      return Promise.resolve(this.comments.filter(comment => !comment.is_deleted).length);
    }
    return 0
  }

  async votesCount(): Promise<number> {
    const votes = await this.votes;
    return votes.reduce((sum, vote) => sum + vote.vote_type, 0);
  }
}
