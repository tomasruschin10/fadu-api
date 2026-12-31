import { AdvertisementModule } from "src/controllers/advertisement/advertisement.module";
import { AuthModule } from "src/controllers/auth/auth.module";
import { BalanceModule } from "src/controllers/balance/balance.module";
import { CareerModule } from "src/controllers/career/career.module";
import { ConfigModule } from "src/controllers/config/config.module";
import { ExtraScoreModule } from "src/controllers/extraScore/extraScore.module";
import { FeedbackModule } from "src/controllers/feedback/feedback.module";
import { GeneralNotificationModule } from "src/controllers/generalNotification/generalNotification.module";
import { LostObjectModule } from "src/controllers/lostObject/lostObject.module";
import { NoticeModule } from "src/controllers/notice/notice.module";
import { OfferModule } from "src/controllers/offer/offer.module";
import { OfferCategoryModule } from "src/controllers/offerCategory/offerCategory.module";
import { OpinionModule } from "src/controllers/opinion/opinion.module";
import { OpinionAnswerModule } from "src/controllers/opinionAnswer/opinionAnswer.module";
import { PartnerModule } from "src/controllers/partner/partner.module";
import { ResourceModule } from "src/controllers/resource/resource.module";
import { ResourceCategoryModule } from "src/controllers/resourceCategory/resourceCategory.module";
import { RewardsRequestsModule } from "src/controllers/rewards-requests/rewards-requests.module";
import { RewardsModule } from "src/controllers/rewards/rewards.module";
import { RoleModule } from "src/controllers/role/role.module";
import { SubjectModule } from "src/controllers/subject/subject.module";
import { SubjectCategoryModule } from "src/controllers/subjectCategory/subjectCategory.module";
import { TagModule } from "src/controllers/tag/tag.module";
import { UserModule } from "src/controllers/user/user.module";
import { UserSubjectModule } from "src/controllers/userSubject/userSubject.module";
import { SuggestionModule } from "src/controllers/suggestion/suggestion.module";
import { OpinionPointsModule } from "src/controllers/opinion-points/opinion-points.module";
import { PushNotificationsModule } from "src/controllers/push-notifications/push-notifications.module";
import { TaskModule } from "src/controllers/task/task.module";
import { EmailModule } from "src/controllers/email/email.module";
import { EventsModule } from "src/controllers/event/event.module";
import { ThreadsModule } from "src/controllers/thread/thread.module";
import { PostsModule } from "src/controllers/post/post.module";
import { CommentsModule } from "src/controllers/comment/comment.module";
import { VotesModule } from "src/controllers/vote/vote.module";
import { SeederModule } from "src/controllers/seeder/seeder.module";
import { ActionTypeModule } from "src/controllers/actionType/actionType.module";
import { ActionModule } from "src/controllers/action/action.module";
import { UserActionModule } from "src/controllers/userAction/userAction.module";
import { ModalModule } from "src/controllers/modal/modal.module";
import { UserModalInteractionModule } from "src/controllers/userModalInteraction/user-modal-interaction.module";
import { PromotionsModule } from "src/controllers/promotion/promotion.module";
import { UserInteractionsModule } from "src/controllers/userInteractions/user-interactions.module";
import { FacultyModule } from "src/controllers/faculty/faculty.module";
import { PaidBannerModule } from "@/controllers/paidBanner/paidBanner.module";
import { FacultyChangeRequestModule } from "@/controllers/faculty-change-request/faculty-change-request.module";
import { AcademicEventModule } from "src/controllers/academicEvent/academicEvent.module";
import { UserEventModule } from "src/controllers/userEvent/userEvent.module";
import { NotificationModule } from "src/controllers/notifications/notification.module";
import { JobOffersModule } from "src/controllers/jobOffers/jobOffers.module";
import { LinkModule } from "src/controllers/link/link.module";
import { AndroidWaitlistModule } from "src/controllers/androidWaitlist/androidWaitlist.module";
import { UniversityWaitlistModule } from "src/controllers/universityWaitlist/universityWaitlist.module";
import { GuestOpinionModule } from "src/controllers/guestOpinion/guestOpinion.module";
import { HistoriaModule } from "src/controllers/historia/historia.module";
import { NewsletterModule } from "src/controllers/newsletter/newsletter.module";
import { BlogModule } from "src/controllers/blog/blog.module";
import { AiModule } from "src/controllers/ai/ai.module";
import { ChairSuggestionModule } from "src/controllers/chairSuggestion/chair-suggestion.module";
import { SubjectCountRequirementModule } from "src/controllers/subjectCountRequirement/subject-count-requirement.module";
import { SiuImportModule } from "src/modules/siu-import/siu-import.module";
import { AudiencesModule } from "src/controllers/audiences/audiences.module";
import { AutomatedCampaignsModule } from "src/controllers/automated-campaigns/automated-campaigns.module";
import { ConsentModule } from "src/controllers/consent/consent.module";
import { StudyGroupsModule } from "src/controllers/study-groups/study-groups.module";
import { AcademicPushModule } from "src/controllers/academic-push/academic-push.module";
import { UserPlanModule } from "src/controllers/user-plan/user-plan.module";

export const controllers = [
  AuthModule,
  UserModule,
  RoleModule,
  AdvertisementModule,
  CareerModule,
  FeedbackModule,
  NoticeModule,
  OfferModule,
  OfferCategoryModule,
  SubjectModule,
  SubjectCategoryModule,
  UserSubjectModule,
  ExtraScoreModule,
  PartnerModule,
  ResourceCategoryModule,
  ResourceModule,
  BalanceModule,
  OpinionModule,
  TagModule,
  OpinionAnswerModule,
  LostObjectModule,
  ConfigModule,
  GeneralNotificationModule,
  SuggestionModule,
  RewardsModule,
  RewardsRequestsModule,
  OpinionPointsModule,
  PushNotificationsModule,
  TaskModule,
  EmailModule,
  EventsModule,
  ThreadsModule,
  PostsModule,
  CommentsModule,
  VotesModule,
  SeederModule,
  ActionTypeModule,
  ActionModule,
  UserActionModule,
  ModalModule,
  UserModalInteractionModule,
  PromotionsModule,
  UserInteractionsModule,
  FacultyModule,
  PaidBannerModule,
  FacultyChangeRequestModule,
  AcademicEventModule,
  UserEventModule,
  NotificationModule,
  JobOffersModule,
  LinkModule,
  AndroidWaitlistModule,
  UniversityWaitlistModule,
  GuestOpinionModule,
  HistoriaModule,
  NewsletterModule,
  BlogModule,
  AiModule,
  ChairSuggestionModule,
  SubjectCountRequirementModule,
  NewsletterModule,
  SiuImportModule,
  AudiencesModule,
  AutomatedCampaignsModule,
  ConsentModule,
  StudyGroupsModule,
  AcademicPushModule,
  UserPlanModule,
];
