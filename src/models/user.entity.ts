import { Moment } from "moment";
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from "typeorm";
import { Career } from "./career.entity";
import { Image } from "./image.entity";
import { UserRole } from "./userRole.entity";
import { Opinion } from './opinion.entity';
import { RewardRequest } from './rewards-requests.entity';
import { ReferralHistory } from "./referralHistory.entity";
import { Vote } from "./vote.entity";
import { Post } from "./post.entity";
import { Comment } from "./comment.entity";
import { Thread } from "./thread.entity";
import { UserAction } from './user-action.entity';
import { PromotionInteraction } from './promotionInteraction.entity';
import { UserInteraction } from "./userInteraction.entity";
import { Faculty } from "./faculty.entity";

@Entity({ name: "users" })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  username: string;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  lastname: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  instagram: string;

  @Column({ nullable: true })
  web: string;

  @Column({ nullable: true })
  linkedin: string;

  @Column({ nullable: true })
  behance: string;

  @Column({ type: 'date', nullable: true })
  birthdate: string | null;

  @Column({ default: false })
  is_visible: boolean;

  @Column({ type: 'timestamp', nullable: true })
  terms_accepted_at: Date | null;

  @Column({ default: false })
  marketing_consent: boolean;

  @Column({ type: 'timestamp', nullable: true })
  marketing_consent_at: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  last_login: Date | null;

  @Column({ nullable: true })
  uid: string;

  @Column({ default: 1, type: "boolean" })
  active: number;

  @Column({ default: false })
  google_user: boolean;

  @Column({ default: false })
  apple_user: boolean;

  @Column({ nullable: true })
  career_id: number;

  @Column({ nullable: true })
  image_id: number;

  @Column({ nullable: true })
  remember_token: string;

  @Column({ nullable: true })
  device_token: string;

  @Column({ nullable: true })
  resetCode: string;

  @Column({nullable:true, default: null, type: 'int'})
  faculty_id: number | null;

  @CreateDateColumn({ type: "timestamp" })
  created_at: Moment;

  @UpdateDateColumn({ type: "timestamp", nullable: true })
  updated_at: Moment;

  //relations

  @ManyToOne(() => Image, (image) => image.id, {
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  @JoinColumn({
    name: "image_id",
    referencedColumnName: "id",
  })
  image: Image;

  @ManyToOne(() => Career, (career) => career.id, {
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  })
  @JoinColumn({
    name: "career_id",
    referencedColumnName: "id",
  })
  career: Career;

  @OneToMany(() => UserRole, (userRole) => userRole.user, { cascade: true })
  @JoinColumn({
    name: "id",
    referencedColumnName: "user_id",
  })
  userRole: UserRole[];

  @Column({ default: false })
  isConfirm: boolean;

  @Column({ nullable: true })
  emailConfirmationCode: string;

  @Column({ type: 'timestamp', nullable: true })
  emailConfirmationCodeGeneratedAt: Date;

  @Column({ nullable: true })
  @Index() // Añadir índice a la columna referral_token
  referral_token: string;

  @OneToMany(() => Opinion, opinion => opinion.student, { cascade: true })
  @JoinColumn({
      name: 'id',
      referencedColumnName: 'student_id'
  })
  opinions: Opinion[];

  @OneToMany(() => RewardRequest, rewardRequest => rewardRequest.user, { cascade: true })
  @JoinColumn({
      name: 'id',
      referencedColumnName: 'user_id'
  })
  rewardRequests: RewardRequest[];

  @OneToMany(() => ReferralHistory, referralHistory => referralHistory.user, { cascade: true })
  @JoinColumn({
      name: 'referral_token',
      referencedColumnName: 'token'
  })
  referralHistory: ReferralHistory[];

  @OneToMany(() => Post, post => post.user)
  posts: Post[];

  @OneToMany(() => Comment, comment => comment.user)
  comments: Comment[];

  @OneToMany(() => Vote, vote => vote.user)
  votes: Vote[];

  @OneToMany(() => Thread, thread => thread.moderator)
  moderatedThreads: Thread[];

  @OneToMany(() => Thread, thread => thread.user)
  createdThreads: Thread[];

  @OneToMany(() => UserAction, userAction => userAction.user)
  userActions: UserAction[];

  @OneToMany(() => PromotionInteraction, interaction => interaction.user)
  promotionInteractions: PromotionInteraction[];

  @OneToMany(() => UserInteraction, interaction => interaction.user)
  interactions: UserInteraction[];

  @ManyToOne(() => Faculty, faculty => faculty.users, {onDelete: 'CASCADE', onUpdate: 'CASCADE'})
  @JoinColumn({
      name: 'faculty_id',
      referencedColumnName: 'id'
  })
  faculty: Faculty;

  // Custom attribute
  get opinionCount(): number {
    return this.opinions ? this.opinions.length : 0;
  }

  get rewardRequestsCount(): number {
    return this.rewardRequests ? this.rewardRequests.length : 0;
  }

  static sanitize(user: any): any {
    if (!user) return user;
    const obj = typeof user.toJSON === 'function' ? user.toJSON() : JSON.parse(JSON.stringify(user));
    delete obj.password;
    delete obj.remember_token;
    delete obj.device_token;
    delete obj.resetCode;
    delete obj.emailConfirmationCode;
    delete obj.emailConfirmationCodeGeneratedAt;
    return obj;
  }

  static sanitizeMany(users: any[]): any[] {
    return users.map(User.sanitize);
  }
}
