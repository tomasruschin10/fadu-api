import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { Comment } from './comment.entity';
import { Vote } from './vote.entity';
import { Moment } from 'moment';
import { Thread } from './thread.entity';
import { Image } from './image.entity';
import { getRepository } from 'typeorm';
import { Faculty } from './faculty.entity';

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

  @Column({nullable:true, default: null, type: 'int'})
  faculty_id: number | null;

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

  userVote?: number;

  @Column({ nullable: true })
  image_id: number;

  @ManyToOne(() => Image, image => image.posts, { nullable: true })
  @JoinColumn({ name: 'image_id' })
  image: Image;

  @Column({ default: false })
  is_published: boolean;

  @ManyToOne(() => Faculty, faculty => faculty.posts, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'faculty_id',
      referencedColumnName: 'id'
  })
  faculty: Faculty;

  // Métodos para cálculo dinámico
  async commentsCount(): Promise<number> {
    if (Array.isArray(this.comments)) {
      // Si los comentarios ya están cargados, filtramos y contamos en memoria
      return this.comments.filter(comment => !comment.is_deleted).length;
    } else {
      // Si los comentarios no están cargados, hacemos una consulta a la base de datos
      const commentRepository = getRepository(Comment);
      return await commentRepository.count({
        where: {
          post: { id: this.id },
          is_deleted: false
        }
      });
    }
  }

  async votesCount(): Promise<number> {
    if (Array.isArray(this.votes)) {
      // Si los votos ya están cargados, calculamos la suma en memoria
      return this.votes.reduce((sum, vote) => sum + vote.vote_type, 0);
    } else {
      // Si los votos no están cargados, hacemos una consulta a la base de datos
      const voteRepository = getRepository(Vote);
      const result = await voteRepository
        .createQueryBuilder('vote')
        .select('SUM(vote.vote_type)', 'sum')
        .where('vote.post_id = :postId', { postId: this.id })
        .getRawOne();
      
      return result.sum || 0;
    }
  }
}
