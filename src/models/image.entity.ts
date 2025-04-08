
import { Entity, Column, PrimaryGeneratedColumn, OneToMany, OneToOne, ManyToOne, JoinColumn, UpdateDateColumn, CreateDateColumn, AfterLoad } from 'typeorm';
import { Moment } from 'moment';
import { Offer } from './offer.entity';
import { FirestorageService } from '../controllers/firestorage/firestorage.service';
import { Post } from './post.entity';

@Entity({name:'images'})
export class Image {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({nullable: true})
  url: string;

  @Column()
  name: string;

  @CreateDateColumn({type: "timestamp"})
  created_at: Moment

  @UpdateDateColumn({type: "timestamp", nullable: true})
  updated_at: Moment

  @ManyToOne(() => Offer, offer => offer.images, { onDelete: 'CASCADE'})
  offer: Offer;

  @OneToMany(() => Post, post => post.image)
  posts: Post[];

  @AfterLoad()
  async modifyUrl() {
    this.url = await FirestorageService.getFileUrl(this.name);
  }
}
