import { User } from 'src/models/user.entity';
import { createConnection } from 'typeorm';
import 'src/config.loader'; // Cargar dotenv PRIMERO
import * as config from "config";
import { Image } from 'src/models/image.entity';
import { Role } from 'src/models/role.entity';
import { UserRole } from 'src/models/userRole.entity';
import { Activity } from 'src/models/activity.entity';
import { Advertisement } from 'src/models/advertisement.entity';
import { Career } from 'src/models/career.entity';
import { Feedback } from 'src/models/feedback.entity';
import { Notice } from 'src/models/notice.entity';
import { Notification } from 'src/models/notification.entity';
import { OfferCategory } from 'src/models/offerCategory.entity';
import { Offer } from 'src/models/offer.entity';
import { SubjectCategory } from 'src/models/subjectCategory.entity';
import { Subject } from 'src/models/subject.entity';
import { UserSubject } from 'src/models/userSubject.entity';
import { ResourceCategory } from 'src/models/resourceCategory.entity';
import { Resource } from 'src/models/resource.entity';
import { Partner } from 'src/models/partner.entity';
import { Balance } from 'src/models/balance.entity';
import { Tag } from 'src/models/tag.entity';
import { OpinionTag } from 'src/models/opinionTag.entity';
import { Opinion } from 'src/models/opinion.entity';
import { OpinionAnswer } from 'src/models/opinionAnswer.entity';
import { LostObject } from 'src/models/lostObject.entity';
import { ExtraScore } from 'src/models/extraScore.entity';
import { Config } from 'src/models/config.entity';
import { GeneralNotification } from 'src/models/generalNotification.entity';
import { SubjectParent } from 'src/models/subjectParent.entity';
import { Reward } from 'src/models/rewards.entity';
import { RewardRequest } from 'src/models/rewards-requests.entity';
import { ScheduledPushNotification } from 'src/models/scheduled_push_notification.entity';
import { ReferralHistory } from 'src/models/referralHistory.entity';
import { Event } from 'src/models/event.entity';
import { Thread } from 'src/models/thread.entity';
import { Post } from 'src/models/post.entity';
import { Comment } from 'src/models/comment.entity';
import { Vote } from 'src/models/vote.entity';
import { Action } from 'src/models/action.entity';
import { UserAction } from 'src/models/user-action.entity';
import { ActionType } from 'src/models/action-type.entity';
import { Modal } from 'src/models/modal.entity';
import { UserModalInteraction } from 'src/models/user-modal-interaction.entity';
import { Promotion } from 'src/models/promotion.entity';
import { PromotionInteraction } from 'src/models/promotionInteraction.entity';
import { UserInteraction } from 'src/models/userInteraction.entity';
import { Faculty } from 'src/models/faculty.entity';
import { PaidBanner } from '@/models/paidBanner.entity';
import { FacultyChangeRequest } from '@/models/faculty-change-request.entity';
import { AcademicEvent } from 'src/models/academicEvent.entity';
import { UserEvent } from 'src/models/userEvent.entity';
import { WeeklyPushLog } from 'src/models/weeklyPushLog.entity';
import { NotificationLog } from 'src/models/notificationLog.entity';
import { InAppNotification } from 'src/models/inAppNotification.entity';
import { JobOffer } from 'src/models/jobOffer.entity';
import { AiUpgradeInterest } from 'src/models/aiUpgradeInterest.entity';
import { AndroidWaitlist } from 'src/models/androidWaitlist.entity';
import { UniversityWaitlist } from 'src/models/universityWaitlist.entity';
import { Historia } from 'src/models/historia.entity';
import { NewsletterSubscriber } from 'src/models/newsletterSubscriber.entity';
import { BlogPost } from 'src/models/blogPost.entity';
import { AiUsage } from 'src/models/aiUsage.entity';
import { OpinionReport } from 'src/models/opinionReport.entity';
import { OpinionUseful } from 'src/models/opinionUseful.entity';
import { ChairSuggestion } from 'src/models/chairSuggestion.entity';
import { SubjectCountRequirement } from 'src/models/subjectCountRequirement.entity';
import { RefreshToken } from 'src/models/refreshToken.entity';
import { NewsletterLog } from 'src/models/newsletter-log.entity';
import { NewsletterUnsubscribed } from 'src/models/newsletter-unsubscribed.entity';
import { SiuImportUsage } from 'src/models/siuImportUsage.entity';
import { AiPublicUsage } from 'src/models/aiPublicUsage.entity';
import { UserBlock } from 'src/models/user-block.entity';
import { AudienceCampaign } from 'src/models/audience-campaign.entity';
import { EmailQueue } from 'src/models/email-queue.entity';
import { AutomatedCampaign } from 'src/models/automated-campaign.entity';
import { CampaignSend } from 'src/models/campaign-send.entity';
import { ContentReport } from 'src/models/contentReport.entity';
import { StudyGroup } from 'src/models/studyGroup.entity';
import { StudyGroupMember } from 'src/models/studyGroupMember.entity';
import { ResourceReport } from 'src/models/resourceReport.entity';
import { GroupMessage } from 'src/models/groupMessage.entity';
import { GroupMessageReport } from 'src/models/groupMessageReport.entity';
import { UserPlan } from 'src/models/userPlan.entity';

interface IEnvironmentConfig {
  db: IDBConfig;
}
interface IDBConfig {
  type: string;
  host: string | any;
  port: number | any;
  username: string | any;
  password: string | any;
  database: string | any;
  synchronize?: boolean;
  logging?: boolean;
  autoLoadEntities?: boolean;
  migrationsRun?: boolean;
}
export const env = process.env.NODE_ENV ?? 'development'
export const SERVER_CONFIG = {
  db: {
    type: 'mysql',
    host: process.env.DB_HOST || config.get("database.host") || 'localhost',
    port: parseInt(process.env.DB_PORT || String(config.get("database.port") || 3306)),
    username: process.env.DB_USERNAME || config.get("database.username") || 'root',
    password: process.env.DB_PASSWORD ?? config.get("database.password") ?? '',
    database: process.env.DB_DATABASE || config.get("database.database") || 'muyfadu',
    logging: false,
    synchronize: false,
    // synchronize:  true,
    autoLoadEntities: true

  }

  /*    db: {
      type: 'mysql',
      host: "db",
      port: 3306,
      username: "user",
      password: "user",
      database:"masfadu",
      logging: true,
      synchronize: env === 'development' ? false : true,
      // synchronize:  true, 
      autoLoadEntities: true
  
    }  */
}

console.log({ SERVER_CONFIG });
export function extendDatabaseConfig(source: IEnvironmentConfig) {
  const DB_CONFIG: any = {};
  Object.assign(DB_CONFIG, source.db, {
    entities: [
      User, Image, Role, UserRole, Activity, Partner, Advertisement, Career,
      Feedback, Notice, Notification, OfferCategory, Offer, SubjectCategory,
      Subject, UserSubject, ExtraScore, ResourceCategory, Resource,
      Balance, Opinion, Tag, OpinionTag, OpinionAnswer, LostObject, Config, GeneralNotification, SubjectParent, Reward, RewardRequest, ScheduledPushNotification, ReferralHistory,
      Event, Thread, Post, Comment, Vote, Action, UserAction, ActionType, Modal, UserModalInteraction, Promotion, PromotionInteraction, UserInteraction,
      Faculty, PaidBanner, FacultyChangeRequest,
      AcademicEvent, UserEvent,
      WeeklyPushLog, NotificationLog, InAppNotification,
      JobOffer, AiUpgradeInterest, AndroidWaitlist, UniversityWaitlist, Historia, NewsletterSubscriber, BlogPost,
      AiUsage, OpinionReport, OpinionUseful,
      ChairSuggestion,
      SubjectCountRequirement,
      RefreshToken,
      NewsletterLog,
      NewsletterUnsubscribed,
      SiuImportUsage,
      AiPublicUsage,
      UserBlock,
      AudienceCampaign,
      EmailQueue,
      AutomatedCampaign,
      CampaignSend,
      ContentReport,
      StudyGroup,
      StudyGroupMember,
      ResourceReport,
      GroupMessage,
      GroupMessageReport,
      UserPlan,
    ],
    migrations: [__dirname + '/../../migrations/*.js'],
    migrationsRun: (process.env.NODE_ENV ?? 'development') === 'production',
    extra: {
      connectionLimit: 10,
      waitForConnections: true,
      connectTimeout: 30000,
      acquireTimeout: 30000,
      enableKeepAlive: true,
      keepAliveInitialDelay: 30000,
    },
  });

  return DB_CONFIG;
}

export const DatabaseConnection = extendDatabaseConfig(SERVER_CONFIG);

console.log(DatabaseConnection);

export const databaseProviders = [
  {
    provide: "DbConnectionToken",
    useFactory: async () => await createConnection(extendDatabaseConfig(SERVER_CONFIG)),
  }
];
