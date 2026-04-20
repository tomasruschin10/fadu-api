import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  JoinColumn,
  ManyToOne,
} from "typeorm";
import { Moment } from "moment";
import { SubjectCategory } from "./subjectCategory.entity";
import { UserSubject } from "./userSubject.entity";
import { Opinion } from "./opinion.entity";
import { SubjectParent } from "./subjectParent.entity";
import { SubjectCountRequirement } from "./subjectCountRequirement.entity";
import { Event } from "./event.entity";
import { Faculty } from "./faculty.entity";

@Entity({ name: "subjects" })
export class Subject {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  label: string;

  @Column({ nullable: true })
  info: string;

  @Column({ nullable: true })
  prefix: string;

  @Column({ nullable: true })
  selective: boolean;

  @Column("simple-array", { nullable: true })
  selectiveSubjects: string[];

  @Column("simple-array", { nullable: true })
  chairs: string[];

  @Column("json", { nullable: true })
  conditions: any;

  @Column({ nullable: true, type: 'int' })
  points: number | null;

  @Column({ nullable: true })
  department: string | null;

  @Column({ nullable: true })
  url: string;

  @Column()
  subject_category_id: number;

  @Column({nullable:true, default: null, type: 'int'})
  faculty_id: number | null;

  @Column({ type: "text", nullable: true })
  ai_summary: string | null;

  @Column({ type: "timestamp", nullable: true })
  ai_summary_updated_at: Date | null;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Moment;

  @UpdateDateColumn({ type: "timestamp", nullable: true })
  updated_at: Moment;

  //relations
  @ManyToOne(() => SubjectCategory, (subjectCategory) => subjectCategory.id, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  @JoinColumn({
    name: "subject_category_id",
    referencedColumnName: "id",
  })
  subjectCategory: SubjectCategory;

  @OneToMany(() => UserSubject, (userSubject) => userSubject.subject, {
    cascade: true,
  })
  @JoinColumn({
    name: "id",
    referencedColumnName: "subject_id",
  })
  userSubject: UserSubject[];

  @OneToMany(() => Opinion, (opinions) => opinions.subject, { cascade: true })
  @JoinColumn({
    name: "id",
    referencedColumnName: "subject_id",
  })
  opinions: Opinion[];

  @OneToMany(() => SubjectParent, (subjectParent) => subjectParent.subject, {
    cascade: true,
  })
  @JoinColumn({
    name: "id",
    referencedColumnName: "subject_id",
  })
  subjectParent: SubjectParent[];

  @OneToMany(() => SubjectCountRequirement, (req) => req.subject, { cascade: true })
  @JoinColumn({ name: 'id', referencedColumnName: 'subject_id' })
  countRequirements: SubjectCountRequirement[];

  @ManyToOne(() => Faculty, faculty => faculty.subjects, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'faculty_id',
      referencedColumnName: 'id'
  })
  faculty: Faculty;
}
