import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, getRepository } from 'typeorm';
import { Post } from './post.entity';
import { Moment } from 'moment';
import { User } from './user.entity';
import { Career } from './career.entity';
import { Image } from './image.entity';
import { Faculty } from './faculty.entity';

@Entity({ name: 'threads' })
export class Thread {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('text', { nullable: true })
  description: string;

  @Column({ nullable: true })
  image_id: number;

  @Column({nullable:true, default: null, type: 'int'})
  faculty_id: number | null;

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

  @Column()
  user_id: number;
  @ManyToOne(() => User, user => user.createdThreads)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ default: false })
  is_published: boolean;

  @Column({ nullable: true, default: null })
  career_id: number;

  @ManyToOne(() => Career, career => career.threads, { nullable: true })
  @JoinColumn({ name: 'career_id' })
  career: Career;

  @ManyToOne(() => Image, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'image_id',
      referencedColumnName: 'id'
  })
  image: Image;

  @ManyToOne(() => Faculty, faculty => faculty.threads, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'faculty_id',
      referencedColumnName: 'id'
  })
  faculty: Faculty;


  // Método para cálculo dinámico de posts
  async postsCount(): Promise<number> {
    if (this.posts && this.posts.length > 0) {
      return this.posts.length;
    } else {
      const postRepository = getRepository(Post);
      return await postRepository.count({ where: { thread: this } });
    }
  }
}