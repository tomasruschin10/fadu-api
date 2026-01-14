import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Moment } from 'moment';
import { User } from './user.entity';
import { Faculty } from './faculty.entity';
import { FacultyChangeRequestStatus } from '@/controllers/faculty-change-request/enum/status.enum';

@Entity({ name: 'faculty_change_requests' })
export class FacultyChangeRequest {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  user_id: number;

  @Column({ type: 'int' })
  current_faculty_id: number;

  @Column({ type: 'int' })
  requested_faculty_id: number;

  @Column({
    type: 'enum',
    enum: FacultyChangeRequestStatus,
    default: FacultyChangeRequestStatus.PENDING,
  })
  status: FacultyChangeRequestStatus;

  @ManyToOne(() => User, (user) => user.id, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({
    name: 'user_id',
    referencedColumnName: 'id',
  })
  user: User;

  @ManyToOne(() => Faculty, (faculty) => faculty.id, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({
    name: 'current_faculty_id',
    referencedColumnName: 'id',
  })
  currentFaculty: Faculty;

  @ManyToOne(() => Faculty, (faculty) => faculty.id, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({
    name: 'requested_faculty_id',
    referencedColumnName: 'id',
  })
  requestedFaculty: Faculty;

  @Column({ type: 'text', nullable: true })
  reason: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Moment;

  @UpdateDateColumn({ type: 'timestamp', nullable: true })
  updated_at: Moment;
}