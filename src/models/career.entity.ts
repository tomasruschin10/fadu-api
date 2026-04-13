import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { Moment } from 'moment';
import { Image } from './image.entity';
import { Event } from './event.entity';
import { Thread } from './thread.entity';
import { Faculty } from './faculty.entity';

@Entity({name:'careers'})
export class Career {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({nullable: true})
  description_url: string;

  @Column()
  image_id: number;

  @Column({nullable:true, default: null, type: 'int'})
  faculty_id: number | null;

  @Column({type: 'json', nullable: true})
  limits: Record<string, number> | null;

  @CreateDateColumn({type: "timestamp"})
  created_at: Moment

  @UpdateDateColumn({type: "timestamp", nullable: true})
  updated_at: Moment

  //relations
  @ManyToOne(() => Image, image => image.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'image_id',
      referencedColumnName: 'id'
  })
  image: Image;

  @ManyToOne(() => Faculty, faculty => faculty.careers, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'faculty_id',
      referencedColumnName: 'id'
  })
  faculty: Faculty;

  @OneToMany(() => Event, event => event.career)
  events: Event[];

  @OneToMany(() => Thread, thread => thread.career)
  threads: Thread[];
}