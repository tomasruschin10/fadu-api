"use strict";
exports.__esModule = true;
exports.repositories = void 0;
var userRepository_service_1 = require("../../database/repositories/userRepository.service");
var userRoleRepository_service_1 = require("../../database/repositories/userRoleRepository.service");
var roleRepository_service_1 = require("../../database/repositories/roleRepository.service");
var imageRepository_service_1 = require("../../database/repositories/imageRepository.service");
var activityRepository_service_1 = require("../../database/repositories/activityRepository.service");
var advertisementRepository_service_1 = require("../../database/repositories/advertisementRepository.service");
var careerRepository_service_1 = require("../../database/repositories/careerRepository.service");
var feedbackRepository_service_1 = require("../../database/repositories/feedbackRepository.service");
var noticeRepository_service_1 = require("../../database/repositories/noticeRepository.service");
var notificationRepository_service_1 = require("../../database/repositories/notificationRepository.service");
var offerCategoryRepository_service_1 = require("../../database/repositories/offerCategoryRepository.service");
var offerRepository_service_1 = require("../../database/repositories/offerRepository.service");
var subjectCategoryRepository_service_1 = require("../../database/repositories/subjectCategoryRepository.service");
var subjectRepository_service_1 = require("../../database/repositories/subjectRepository.service");
var userSubjectRepository_service_1 = require("../../database/repositories/userSubjectRepository.service");
var resourceCategoryRepository_service_1 = require("../../database/repositories/resourceCategoryRepository.service");
var resourceRepository_service_1 = require("../../database/repositories/resourceRepository.service");
var partnerRepository_service_1 = require("../../database/repositories/partnerRepository.service");
var opinionRepository_service_1 = require("../../database/repositories/opinionRepository.service");
var opinionTagRepository_service_1 = require("../../database/repositories/opinionTagRepository.service");
var tagRepository_service_1 = require("../../database/repositories/tagRepository.service");
var balanceRepository_service_1 = require("../../database/repositories/balanceRepository.service");
var opinionAnswerRepository_service_1 = require("../../database/repositories/opinionAnswerRepository.service");
var lostObjectRepository_service_1 = require("../../database/repositories/lostObjectRepository.service");
var extraScoreRepository_service_1 = require("../../database/repositories/extraScoreRepository.service");
var configRepository_service_1 = require("../../database/repositories/configRepository.service");
var generalNotificationRepository_service_1 = require("../../database/repositories/generalNotificationRepository.service");
var subjectParentRepository_service_1 = require("../../database/repositories/subjectParentRepository.service");
var rewardRepository_service_1 = require("../../database/repositories/rewardRepository.service");
var rewardsRequestsRepository_service_1 = require("../../database/repositories/rewardsRequestsRepository.service");
var pushNotificationsRepository_service_1 = require("../../database/repositories/pushNotificationsRepository.service");
var referralHistoryRepository_service_1 = require("../../database/repositories/referralHistoryRepository.service");
var eventRepository_service_1 = require("../../database/repositories/eventRepository.service");
var threadRepository_service_1 = require("../../database/repositories/threadRepository.service");
var postRepository_service_1 = require("../../database/repositories/postRepository.service");
var commentRepository_service_1 = require("../../database/repositories/commentRepository.service");
var voteRepository_service_1 = require("../../database/repositories/voteRepository.service");
var actionRepository_service_1 = require("../../database/repositories/actionRepository.service");
var actionTypeRepository_service_1 = require("../../database/repositories/actionTypeRepository.service");
var userActionRepository_service_1 = require("../../database/repositories/userActionRepository.service");
var modalRepository_service_1 = require("../../database/repositories/modalRepository.service");
var userModalInteractionRepository_service_1 = require("../../database/repositories/userModalInteractionRepository.service");
var promotion_repository_1 = require("../../database/repositories/promotion.repository");
var promotionInteraction_repository_1 = require("../../database/repositories/promotionInteraction.repository");
var userInteraction_repository_1 = require("../../database/repositories/userInteraction.repository");
var faculty_repository_1 = require("../../database/repositories/faculty.repository");
var paidBanner_repository_1 = require("@/modules/database/repositories/paidBanner.repository");
var facultyChangeRequest_repository_1 = require("@/modules/database/repositories/facultyChangeRequest.repository");
var academicEventRepository_service_1 = require("../../database/repositories/academicEventRepository.service");
var aiUsageRepository_service_1 = require("../../database/repositories/aiUsageRepository.service");
var opinionReportRepository_service_1 = require("../../database/repositories/opinionReportRepository.service");
var opinionUsefulRepository_service_1 = require("../../database/repositories/opinionUsefulRepository.service");
exports.repositories = [
    userRepository_service_1.UserRepository,
    userRoleRepository_service_1.UserRoleRepository,
    roleRepository_service_1.RoleRepository,
    imageRepository_service_1.ImageRepository,
    activityRepository_service_1.ActivityRepository,
    advertisementRepository_service_1.AdvertisementRepository,
    careerRepository_service_1.CareerRepository,
    feedbackRepository_service_1.FeedbackRepository,
    noticeRepository_service_1.NoticeRepository,
    notificationRepository_service_1.NotificationRepository,
    offerCategoryRepository_service_1.OfferCategoryRepository,
    offerRepository_service_1.OfferRepository,
    subjectCategoryRepository_service_1.SubjectCategoryRepository,
    subjectRepository_service_1.SubjectRepository,
    userSubjectRepository_service_1.UserSubjectRepository,
    extraScoreRepository_service_1.ExtraScoreRepository,
    resourceCategoryRepository_service_1.ResourceCategoryRepository,
    resourceRepository_service_1.ResourceRepository,
    partnerRepository_service_1.PartnerRepository,
    balanceRepository_service_1.BalanceRepository,
    opinionRepository_service_1.OpinionRepository,
    tagRepository_service_1.TagRepository,
    opinionTagRepository_service_1.OpinionTagRepository,
    opinionAnswerRepository_service_1.OpinionAnswerRepository,
    lostObjectRepository_service_1.LostObjectRepository,
    configRepository_service_1.ConfigRepository,
    generalNotificationRepository_service_1.GeneralNotificationRepository,
    subjectParentRepository_service_1.SubjectParentRepository,
    rewardRepository_service_1.RewardRepository,
    rewardsRequestsRepository_service_1.RewardsRequestsRepository,
    pushNotificationsRepository_service_1.ScheduledPushNotificationRepository,
    referralHistoryRepository_service_1.ReferralHistoryRepository,
    eventRepository_service_1.EventRepository,
    threadRepository_service_1.ThreadRepository,
    postRepository_service_1.PostRepository,
    commentRepository_service_1.CommentRepository,
    voteRepository_service_1.VoteRepository,
    actionRepository_service_1.ActionRepository,
    actionTypeRepository_service_1.ActionTypeRepository,
    userActionRepository_service_1.UserActionRepository,
    modalRepository_service_1.ModalRepository,
    userModalInteractionRepository_service_1.UserModalInteractionRepository,
    promotion_repository_1.PromotionRepository,
    promotionInteraction_repository_1.PromotionInteractionRepository,
    userInteraction_repository_1.UserInteractionRepository,
    faculty_repository_1.FacultyRepository,
    paidBanner_repository_1.PaidBannerRepository,
    facultyChangeRequest_repository_1.FacultyChangeRequestRepository,
    academicEventRepository_service_1.AcademicEventRepository,
    aiUsageRepository_service_1.AiUsageRepository,
    opinionReportRepository_service_1.OpinionReportRepository,
    opinionUsefulRepository_service_1.OpinionUsefulRepository,
];
