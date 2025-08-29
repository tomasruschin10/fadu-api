import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { Moment } from 'moment';
import { Image } from './image.entity';
import { Career } from './career.entity';
import { User } from './user.entity';
import { Event } from './event.entity';
import { Advertisement } from './advertisement.entity';
import { Modal } from './modal.entity';
import { Offer } from './offer.entity';
import { Thread } from './thread.entity';
import { Post } from './post.entity';
import { Subject } from './subject.entity';
import { SubjectCategory } from './subjectCategory.entity';
import { Notice } from './notice.entity';
import { Reward } from './rewards.entity';
import { Promotion } from './promotion.entity';

@Entity({ name: 'faculties' })
export class Faculty {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ type: 'longtext' })
  description: string;

  @Column({ nullable: true })
  image_id: string;

  @ManyToOne(() => Image, image => image.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'image_id',
      referencedColumnName: 'id'
  })
  image: Image;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Moment;

  @UpdateDateColumn({ type: "timestamp", nullable: true })
  updated_at: Moment;

  //! Relations
  @OneToMany(() => Career, career => career.faculty)
  careers: Career[];

  @OneToMany(() => User, user => user.faculty)
  users: User[];

  @OneToMany(() => Event, event => event.faculty)
  events: Event[];

  @OneToMany(() => Advertisement, advertisement => advertisement.faculty)
  advertisements: Advertisement[];

  @OneToMany(() => Modal, modal => modal.faculty)
  modals: Modal[];

  @OneToMany(() => Offer, offer => offer.faculty)
  offers: Offer[];

  @OneToMany(() => Thread, thread => thread.faculty)
  threads: Thread[];

  @OneToMany(() => Post, post => post.faculty)
  posts: Post[];

  @OneToMany(() => Subject, subject => subject.faculty)
  subjects: Subject[];

  @OneToMany(() => SubjectCategory, subjectCategory => subjectCategory.faculty)
  subjectsCategories: SubjectCategory[];

  @OneToMany(() => Notice, notice => notice.faculty)
  notices: Notice[];

  @OneToMany(() => Reward, reward => reward.faculty)
  rewards: Reward[];

  @OneToMany(() => Promotion, promotion => promotion.faculty)
  promotions: Promotion[];
}