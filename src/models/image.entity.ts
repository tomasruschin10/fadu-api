
import { Entity, Column, PrimaryGeneratedColumn, OneToMany, OneToOne, ManyToOne, JoinColumn, UpdateDateColumn, CreateDateColumn, AfterLoad } from 'typeorm';
import { Moment } from 'moment';
import { FirestorageService } from '../controllers/firestorage/firestorage.service';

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

  @AfterLoad()
  async modifyUrl() {
    this.url = await FirestorageService.getFileUrl(this.name);
  }

}
