
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany, JoinColumn, ManyToOne } from 'typeorm';
import { Moment } from 'moment';
import { Image } from './image.entity';
import { UserInteraction } from './userInteraction.entity';
import { Promotion } from './promotion.entity';
import { Faculty } from './faculty.entity';

@Entity({name:'notices'})
export class Notice {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('text')
  url: string;

  @Column()
  image_id: number;

  @Column({nullable: true})
  promotion_id: number;

  @Column({type: 'datetime'})
  date_start: Date;

  @Column({type: 'datetime'})
  date_end: Date;

  @Column({nullable:true, default: null, type: 'int'})
  faculty_id: number | null;

  @CreateDateColumn({type: "timestamp"})
  created_at: Moment

  @UpdateDateColumn({type: "timestamp", nullable: true})
  updated_at: Moment

  
  @ManyToOne(() => Image, image => image.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'image_id',
      referencedColumnName: 'id'
  })
  image: Image;

  @ManyToOne(() => Promotion, promotion => promotion.id, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'promotion_id',
      referencedColumnName: 'id'
  })
  promotion: Promotion;

  @OneToMany(() => UserInteraction, interaction => interaction.notice)
  interactions: UserInteraction[];

  @ManyToOne(() => Faculty, faculty => faculty.notices, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'faculty_id',
      referencedColumnName: 'id'
  })
  faculty: Faculty;
}