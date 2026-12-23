
import { Role } from '../../../models/role.entity';
import { UserRole } from '../../../models/userRole.entity';
import { Connection } from 'typeorm';
import { User } from '../../../models/user.entity';
import { Image } from '../../../models/image.entity';
import { Activity } from 'src/models/activity.entity';
import { Advertisement } from 'src/models/advertisement.entity';
import { Career } from 'src/models/career.entity';
import { Feedback } from 'src/models/feedback.entity';
import { Notice } from 'src/models/notice.entity';
import { Notification } from 'src/models/notification.entity';
import { Offer } from 'src/models/offer.entity';
import { OfferCategory } from 'src/models/offerCategory.entity';
import { Subject } from 'src/models/subject.entity';
import { SubjectCategory } from 'src/models/subjectCategory.entity';
import { UserSubject } from 'src/models/userSubject.entity';
import { Resource } from 'src/models/resource.entity';
import { ResourceCategory } from 'src/models/resourceCategory.entity';
import { Partner } from 'src/models/partner.entity';
import { Balance } from 'src/models/balance.entity';
import { Opinion } from 'src/models/opinion.entity';
import { Tag } from 'src/models/tag.entity';
import { OpinionTag } from 'src/models/opinionTag.entity';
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
import { Post } from 'src/models/post.entity';
import { Comment } from 'src/models/comment.entity';
import { Vote } from 'src/models/vote.entity';
import { Thread } from 'src/models/thread.entity';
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
import { NewsletterLog } from 'src/models/newsletter-log.entity';
import { NewsletterUnsubscribed } from 'src/models/newsletter-unsubscribed.entity';
import { SiuImportUsage } from 'src/models/siuImportUsage.entity';
import { AiPublicUsage } from 'src/models/aiPublicUsage.entity';
import { UserBlock } from 'src/models/user-block.entity';
import { ContentReport } from 'src/models/contentReport.entity';
import { StudyGroup } from 'src/models/studyGroup.entity';
import { StudyGroupMember } from 'src/models/studyGroupMember.entity';
import { ResourceReport } from 'src/models/resourceReport.entity';
import { GroupMessage } from 'src/models/groupMessage.entity';
import { GroupMessageReport } from 'src/models/groupMessageReport.entity';
import { UserPlan } from 'src/models/userPlan.entity';

export const databaseProviders = [
  {
    provide: 'USER_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(User),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'USER_ROLE_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(UserRole),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'ROLE_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Role),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'IMAGE_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Image),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'ACTIVITY_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Activity),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'PARTNER_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Partner),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'ADVERTISEMENT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Advertisement),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'CAREER_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Career),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'FEEDBACK_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Feedback),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'NOTICE_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Notice),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'NOTIFICATION_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Notification),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'OFFER_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Offer),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'OFFER_CATEGORY_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(OfferCategory),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'SUBJECT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Subject),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'SUBJECT_CATEGORY_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(SubjectCategory),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'USER_SUBJECT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(UserSubject),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'EXTRA_SCORE_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(ExtraScore),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'RESOURCE_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Resource),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'RESOURCE_CATEGORY_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(ResourceCategory),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'BALANCE_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Balance),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'OPINION_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Opinion),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'OPINION_TAG_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(OpinionTag),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'OPINION_ANSWER_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(OpinionAnswer),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'TAG_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Tag),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'LOST_OBJECT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(LostObject),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'CONFIG_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Config),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'GENERAL_NOTIFICATION_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(GeneralNotification),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'SUBJECT_PARENT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(SubjectParent),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'REWARD_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Reward),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'REWARD_REQUEST_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(RewardRequest),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'SCHEDULED_PUSH_NOTIFICATION_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(ScheduledPushNotification),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'REFERRAL_HISTORY_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(ReferralHistory),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'EVENT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Event),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'POST_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Post),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'COMMENT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Comment),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'VOTE_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Vote),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'THREAD_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Thread),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'ACTIONS_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Action),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'ACTIONS_USER_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(UserAction),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'ACTIONS_TYPE_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(ActionType),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'MODAL_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Modal),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'USER_MODAL_INTERACTION_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(UserModalInteraction),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'PROMOTION_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Promotion),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'PROMOTION_INTERACTION_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(PromotionInteraction),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'USER_INTERACTION_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(UserInteraction),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'FACULTY_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Faculty),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'PAID_BANNER_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(PaidBanner),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'FACULTY_CHANGE_REQUEST_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(FacultyChangeRequest),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'ACADEMIC_EVENT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(AcademicEvent),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'USER_EVENT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(UserEvent),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'WEEKLY_PUSH_LOG_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(WeeklyPushLog),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'NOTIFICATION_LOG_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(NotificationLog),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'IN_APP_NOTIFICATION_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(InAppNotification),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'JOB_OFFER_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(JobOffer),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'AI_UPGRADE_INTEREST_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(AiUpgradeInterest),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'ANDROID_WAITLIST_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(AndroidWaitlist),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'UNIVERSITY_WAITLIST_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(UniversityWaitlist),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'HISTORIA_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(Historia),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'NEWSLETTER_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(NewsletterSubscriber),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'BLOG_POST_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(BlogPost),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'AI_USAGE_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(AiUsage),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'AI_PUBLIC_USAGE_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(AiPublicUsage),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'OPINION_REPORT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(OpinionReport),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'OPINION_USEFUL_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(OpinionUseful),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'CHAIR_SUGGESTION_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(ChairSuggestion),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'SUBJECT_COUNT_REQUIREMENT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(SubjectCountRequirement),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'NEWSLETTER_LOG_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(NewsletterLog),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'NEWSLETTER_UNSUBSCRIBED_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(NewsletterUnsubscribed),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'SIU_IMPORT_USAGE_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(SiuImportUsage),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'USER_BLOCK_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(UserBlock),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'CONTENT_REPORT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(ContentReport),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'STUDY_GROUP_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(StudyGroup),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'STUDY_GROUP_MEMBER_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(StudyGroupMember),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'RESOURCE_REPORT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(ResourceReport),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'GROUP_MESSAGE_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(GroupMessage),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'GROUP_MESSAGE_REPORT_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(GroupMessageReport),
    inject: ['DbConnectionToken'],
  },
  {
    provide: 'USER_PLAN_REPOSITORY',
    useFactory: (connection: Connection) => connection.getRepository(UserPlan),
    inject: ['DbConnectionToken'],
  },
];
