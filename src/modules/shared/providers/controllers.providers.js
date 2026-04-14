"use strict";
exports.__esModule = true;
exports.controllers = void 0;
var advertisement_module_1 = require("../../../controllers/advertisement/advertisement.module");
var auth_module_1 = require("../../../controllers/auth/auth.module");
var balance_module_1 = require("../../../controllers/balance/balance.module");
var career_module_1 = require("../../../controllers/career/career.module");
var config_module_1 = require("../../../controllers/config/config.module");
var extraScore_module_1 = require("../../../controllers/extraScore/extraScore.module");
var feedback_module_1 = require("../../../controllers/feedback/feedback.module");
var generalNotification_module_1 = require("../../../controllers/generalNotification/generalNotification.module");
var lostObject_module_1 = require("../../../controllers/lostObject/lostObject.module");
var notice_module_1 = require("../../../controllers/notice/notice.module");
var offer_module_1 = require("../../../controllers/offer/offer.module");
var offerCategory_module_1 = require("../../../controllers/offerCategory/offerCategory.module");
var opinion_module_1 = require("../../../controllers/opinion/opinion.module");
var opinionAnswer_module_1 = require("../../../controllers/opinionAnswer/opinionAnswer.module");
var partner_module_1 = require("../../../controllers/partner/partner.module");
var resource_module_1 = require("../../../controllers/resource/resource.module");
var resourceCategory_module_1 = require("../../../controllers/resourceCategory/resourceCategory.module");
var rewards_requests_module_1 = require("../../../controllers/rewards-requests/rewards-requests.module");
var rewards_module_1 = require("../../../controllers/rewards/rewards.module");
var role_module_1 = require("../../../controllers/role/role.module");
var subject_module_1 = require("../../../controllers/subject/subject.module");
var subjectCategory_module_1 = require("../../../controllers/subjectCategory/subjectCategory.module");
var tag_module_1 = require("../../../controllers/tag/tag.module");
var user_module_1 = require("../../../controllers/user/user.module");
var userSubject_module_1 = require("../../../controllers/userSubject/userSubject.module");
var suggestion_module_1 = require("../../../controllers/suggestion/suggestion.module");
var opinion_points_module_1 = require("../../../controllers/opinion-points/opinion-points.module");
var push_notifications_module_1 = require("../../../controllers/push-notifications/push-notifications.module");
var task_module_1 = require("../../../controllers/task/task.module");
var email_module_1 = require("../../../controllers/email/email.module");
var event_module_1 = require("../../../controllers/event/event.module");
var thread_module_1 = require("../../../controllers/thread/thread.module");
var post_module_1 = require("../../../controllers/post/post.module");
var comment_module_1 = require("../../../controllers/comment/comment.module");
var vote_module_1 = require("../../../controllers/vote/vote.module");
var seeder_module_1 = require("../../../controllers/seeder/seeder.module");
var actionType_module_1 = require("../../../controllers/actionType/actionType.module");
var action_module_1 = require("../../../controllers/action/action.module");
var userAction_module_1 = require("../../../controllers/userAction/userAction.module");
var modal_module_1 = require("../../../controllers/modal/modal.module");
var user_modal_interaction_module_1 = require("../../../controllers/userModalInteraction/user-modal-interaction.module");
var promotion_module_1 = require("../../../controllers/promotion/promotion.module");
var user_interactions_module_1 = require("../../../controllers/userInteractions/user-interactions.module");
var faculty_module_1 = require("../../../controllers/faculty/faculty.module");
var paidBanner_module_1 = require("@/controllers/paidBanner/paidBanner.module");
var faculty_change_request_module_1 = require("@/controllers/faculty-change-request/faculty-change-request.module");
var academicEvent_module_1 = require("../../../controllers/academicEvent/academicEvent.module");
var ai_module_1 = require("../../../controllers/ai/ai.module");
exports.controllers = [
    auth_module_1.AuthModule,
    user_module_1.UserModule,
    role_module_1.RoleModule,
    advertisement_module_1.AdvertisementModule,
    career_module_1.CareerModule,
    feedback_module_1.FeedbackModule,
    notice_module_1.NoticeModule,
    offer_module_1.OfferModule,
    offerCategory_module_1.OfferCategoryModule,
    subject_module_1.SubjectModule,
    subjectCategory_module_1.SubjectCategoryModule,
    userSubject_module_1.UserSubjectModule,
    extraScore_module_1.ExtraScoreModule,
    partner_module_1.PartnerModule,
    resourceCategory_module_1.ResourceCategoryModule,
    resource_module_1.ResourceModule,
    balance_module_1.BalanceModule,
    opinion_module_1.OpinionModule,
    tag_module_1.TagModule,
    opinionAnswer_module_1.OpinionAnswerModule,
    lostObject_module_1.LostObjectModule,
    config_module_1.ConfigModule,
    generalNotification_module_1.GeneralNotificationModule,
    suggestion_module_1.SuggestionModule,
    rewards_module_1.RewardsModule,
    rewards_requests_module_1.RewardsRequestsModule,
    opinion_points_module_1.OpinionPointsModule,
    push_notifications_module_1.PushNotificationsModule,
    task_module_1.TaskModule,
    email_module_1.EmailModule,
    event_module_1.EventsModule,
    thread_module_1.ThreadsModule,
    post_module_1.PostsModule,
    comment_module_1.CommentsModule,
    vote_module_1.VotesModule,
    seeder_module_1.SeederModule,
    actionType_module_1.ActionTypeModule,
    action_module_1.ActionModule,
    userAction_module_1.UserActionModule,
    modal_module_1.ModalModule,
    user_modal_interaction_module_1.UserModalInteractionModule,
    promotion_module_1.PromotionsModule,
    user_interactions_module_1.UserInteractionsModule,
    faculty_module_1.FacultyModule,
    paidBanner_module_1.PaidBannerModule,
    faculty_change_request_module_1.FacultyChangeRequestModule,
    academicEvent_module_1.AcademicEventModule,
    ai_module_1.AiModule,
];
