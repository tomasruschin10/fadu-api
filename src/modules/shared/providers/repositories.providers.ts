import { UserRepository } from '../../database/repositories/userRepository.service';
import { UserRoleRepository } from '../../database/repositories/userRoleRepository.service';
import { RoleRepository } from '../../database/repositories/roleRepository.service';
import { ImageRepository } from '../../database/repositories/imageRepository.service';
import { ActivityRepository } from 'src/modules/database/repositories/activityRepository.service';
import { AdvertisementRepository } from 'src/modules/database/repositories/advertisementRepository.service';
import { CareerRepository } from 'src/modules/database/repositories/careerRepository.service';
import { FeedbackRepository } from 'src/modules/database/repositories/feedbackRepository.service';
import { NoticeRepository } from 'src/modules/database/repositories/noticeRepository.service';
import { NotificationRepository } from 'src/modules/database/repositories/notificationRepository.service';
import { OfferCategoryRepository } from 'src/modules/database/repositories/offerCategoryRepository.service';
import { OfferRepository } from 'src/modules/database/repositories/offerRepository.service';
import { SubjectCategoryRepository } from 'src/modules/database/repositories/subjectCategoryRepository.service';
import { SubjectRepository } from 'src/modules/database/repositories/subjectRepository.service';
import { UserSubjectRepository } from 'src/modules/database/repositories/userSubjectRepository.service';
import { ResourceCategoryRepository } from 'src/modules/database/repositories/resourceCategoryRepository.service';
import { ResourceRepository } from 'src/modules/database/repositories/resourceRepository.service';
import { PartnerRepository } from 'src/modules/database/repositories/partnerRepository.service';
import { OpinionRepository } from 'src/modules/database/repositories/opinionRepository.service';
import { OpinionTagRepository } from 'src/modules/database/repositories/opinionTagRepository.service';
import { TagRepository } from 'src/modules/database/repositories/tagRepository.service';
import { BalanceRepository } from 'src/modules/database/repositories/balanceRepository.service';
import { OpinionAnswerRepository } from 'src/modules/database/repositories/opinionAnswerRepository.service';
import { LostObjectRepository } from 'src/modules/database/repositories/lostObjectRepository.service';
import { ExtraScoreRepository } from 'src/modules/database/repositories/extraScoreRepository.service';
import { ConfigRepository } from 'src/modules/database/repositories/configRepository.service';
import { GeneralNotificationRepository } from 'src/modules/database/repositories/generalNotificationRepository.service';
import { SubjectParentRepository } from 'src/modules/database/repositories/subjectParentRepository.service';
import { RewardRepository } from 'src/modules/database/repositories/rewardRepository.service';
import { RewardsRequestsRepository } from 'src/modules/database/repositories/rewardsRequestsRepository.service';
import { ScheduledPushNotificationRepository } from 'src/modules/database/repositories/pushNotificationsRepository.service';
import { ReferralHistoryRepository } from 'src/modules/database/repositories/referralHistoryRepository.service';
import { EventRepository } from 'src/modules/database/repositories/eventRepository.service';
import { ThreadRepository } from 'src/modules/database/repositories/threadRepository.service';
import { PostRepository } from 'src/modules/database/repositories/postRepository.service';
import { CommentRepository } from 'src/modules/database/repositories/commentRepository.service';
import { VoteRepository } from 'src/modules/database/repositories/voteRepository.service';
import { ActionRepository } from 'src/modules/database/repositories/actionRepository.service';
import { ActionTypeRepository } from 'src/modules/database/repositories/actionTypeRepository.service';
import { UserActionRepository } from 'src/modules/database/repositories/userActionRepository.service';
import { ModalRepository } from 'src/modules/database/repositories/modalRepository.service';
import { UserModalInteractionRepository } from 'src/modules/database/repositories/userModalInteractionRepository.service';
import { PromotionRepository } from 'src/modules/database/repositories/promotion.repository';
import { PromotionInteractionRepository } from 'src/modules/database/repositories/promotionInteraction.repository';
import { UserInteraction } from 'src/models/userInteraction.entity';
import { UserInteractionRepository } from 'src/modules/database/repositories/userInteraction.repository';
import { FacultyRepository } from 'src/modules/database/repositories/faculty.repository';
import { PaidBannerRepository } from '@/modules/database/repositories/paidBanner.repository';
import { FacultyChangeRequestRepository } from '@/modules/database/repositories/facultyChangeRequest.repository';
import { AcademicEventRepository } from 'src/modules/database/repositories/academicEventRepository.service';
import { UserEventRepository } from 'src/modules/database/repositories/userEventRepository.service';
import { WeeklyPushLogRepository } from 'src/modules/database/repositories/weeklyPushLogRepository.service';
import { NotificationLogRepository } from 'src/modules/database/repositories/notificationLogRepository.service';
import { InAppNotificationRepository } from 'src/modules/database/repositories/inAppNotificationRepository.service';
import { JobOfferRepository } from 'src/modules/database/repositories/jobOfferRepository.service';
import { AiUpgradeInterestRepository } from 'src/modules/database/repositories/aiUpgradeInterestRepository.service';
import { AndroidWaitlistRepository } from 'src/modules/database/repositories/androidWaitlistRepository.service';
import { UniversityWaitlistRepository } from 'src/modules/database/repositories/universityWaitlistRepository.service';
import { HistoriaRepository } from 'src/modules/database/repositories/historiaRepository.service';
import { NewsletterRepository } from 'src/modules/database/repositories/newsletterRepository.service';
import { BlogPostRepository } from 'src/modules/database/repositories/blogPostRepository.service';
import { AiUsageRepository } from 'src/modules/database/repositories/aiUsageRepository.service';
import { OpinionReportRepository } from 'src/modules/database/repositories/opinionReportRepository.service';
import { OpinionUsefulRepository } from 'src/modules/database/repositories/opinionUsefulRepository.service';
import { AiPublicUsageRepository } from 'src/modules/database/repositories/aiPublicUsageRepository.service';
import { UserBlockRepository } from 'src/modules/database/repositories/userBlockRepository.service';
import { ContentReportRepository } from 'src/modules/database/repositories/contentReportRepository.service';
import { StudyGroupRepository } from 'src/modules/database/repositories/studyGroupRepository.service';
import { ResourceReportRepository } from 'src/modules/database/repositories/resourceReportRepository.service';
import { UserPlanRepository } from 'src/modules/database/repositories/userPlan.repository';
export const repositories = [
    UserRepository,
    UserRoleRepository,
    RoleRepository,
    ImageRepository,
    ActivityRepository,
    AdvertisementRepository,
    CareerRepository,
    FeedbackRepository,
    NoticeRepository,
    NotificationRepository,
    OfferCategoryRepository,
    OfferRepository,
    SubjectCategoryRepository,
    SubjectRepository,
    UserSubjectRepository,
    ExtraScoreRepository,
    ResourceCategoryRepository,
    ResourceRepository,
    PartnerRepository,
    BalanceRepository,
    OpinionRepository,
    TagRepository,
    OpinionTagRepository,
    OpinionAnswerRepository,
    LostObjectRepository,
    ConfigRepository,
    GeneralNotificationRepository,
    SubjectParentRepository,
    RewardRepository,
    RewardsRequestsRepository,
    ScheduledPushNotificationRepository,
    ReferralHistoryRepository,
    EventRepository,
    ThreadRepository,
    PostRepository,
    CommentRepository,
    VoteRepository,
    ActionRepository,
    ActionTypeRepository,
    UserActionRepository,
    ModalRepository,
    UserModalInteractionRepository,
    PromotionRepository,
    PromotionInteractionRepository,
    UserInteractionRepository,
    FacultyRepository,
    PaidBannerRepository,
    FacultyChangeRequestRepository,
    AcademicEventRepository,
    UserEventRepository,
    WeeklyPushLogRepository,
    NotificationLogRepository,
    InAppNotificationRepository,
    JobOfferRepository,
    AiUpgradeInterestRepository,
    AndroidWaitlistRepository,
    UniversityWaitlistRepository,
    HistoriaRepository,
    NewsletterRepository,
    BlogPostRepository,
    AiUsageRepository,
    OpinionReportRepository,
    OpinionUsefulRepository,
    AiPublicUsageRepository,
    UserBlockRepository,
    ContentReportRepository,
    StudyGroupRepository,
    ResourceReportRepository,
    UserPlanRepository,
]
