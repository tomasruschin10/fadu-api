"use strict";
exports.__esModule = true;
exports.databaseProviders = void 0;
var role_entity_1 = require("../../../models/role.entity");
var userRole_entity_1 = require("../../../models/userRole.entity");
var user_entity_1 = require("../../../models/user.entity");
var image_entity_1 = require("../../../models/image.entity");
var activity_entity_1 = require("../../../models/activity.entity");
var advertisement_entity_1 = require("../../../models/advertisement.entity");
var career_entity_1 = require("../../../models/career.entity");
var feedback_entity_1 = require("../../../models/feedback.entity");
var notice_entity_1 = require("../../../models/notice.entity");
var notification_entity_1 = require("../../../models/notification.entity");
var offer_entity_1 = require("../../../models/offer.entity");
var offerCategory_entity_1 = require("../../../models/offerCategory.entity");
var subject_entity_1 = require("../../../models/subject.entity");
var subjectCategory_entity_1 = require("../../../models/subjectCategory.entity");
var userSubject_entity_1 = require("../../../models/userSubject.entity");
var resource_entity_1 = require("../../../models/resource.entity");
var resourceCategory_entity_1 = require("../../../models/resourceCategory.entity");
var partner_entity_1 = require("../../../models/partner.entity");
var balance_entity_1 = require("../../../models/balance.entity");
var opinion_entity_1 = require("../../../models/opinion.entity");
var tag_entity_1 = require("../../../models/tag.entity");
var opinionTag_entity_1 = require("../../../models/opinionTag.entity");
var opinionAnswer_entity_1 = require("../../../models/opinionAnswer.entity");
var lostObject_entity_1 = require("../../../models/lostObject.entity");
var extraScore_entity_1 = require("../../../models/extraScore.entity");
var config_entity_1 = require("../../../models/config.entity");
var generalNotification_entity_1 = require("../../../models/generalNotification.entity");
var subjectParent_entity_1 = require("../../../models/subjectParent.entity");
var rewards_entity_1 = require("../../../models/rewards.entity");
var rewards_requests_entity_1 = require("../../../models/rewards-requests.entity");
var scheduled_push_notification_entity_1 = require("../../../models/scheduled_push_notification.entity");
var referralHistory_entity_1 = require("../../../models/referralHistory.entity");
var event_entity_1 = require("../../../models/event.entity");
var post_entity_1 = require("../../../models/post.entity");
var comment_entity_1 = require("../../../models/comment.entity");
var vote_entity_1 = require("../../../models/vote.entity");
var thread_entity_1 = require("../../../models/thread.entity");
var action_entity_1 = require("../../../models/action.entity");
var user_action_entity_1 = require("../../../models/user-action.entity");
var action_type_entity_1 = require("../../../models/action-type.entity");
var modal_entity_1 = require("../../../models/modal.entity");
var user_modal_interaction_entity_1 = require("../../../models/user-modal-interaction.entity");
var promotion_entity_1 = require("../../../models/promotion.entity");
var promotionInteraction_entity_1 = require("../../../models/promotionInteraction.entity");
var userInteraction_entity_1 = require("../../../models/userInteraction.entity");
var faculty_entity_1 = require("../../../models/faculty.entity");
var paidBanner_entity_1 = require("@/models/paidBanner.entity");
var faculty_change_request_entity_1 = require("@/models/faculty-change-request.entity");
var academicEvent_entity_1 = require("../../../models/academicEvent.entity");
var aiUsage_entity_1 = require("../../../models/aiUsage.entity");
var opinionReport_entity_1 = require("../../../models/opinionReport.entity");
var opinionUseful_entity_1 = require("../../../models/opinionUseful.entity");
exports.databaseProviders = [
    {
        provide: 'USER_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(user_entity_1.User); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'USER_ROLE_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(userRole_entity_1.UserRole); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'ROLE_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(role_entity_1.Role); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'IMAGE_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(image_entity_1.Image); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'ACTIVITY_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(activity_entity_1.Activity); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'PARTNER_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(partner_entity_1.Partner); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'ADVERTISEMENT_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(advertisement_entity_1.Advertisement); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'CAREER_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(career_entity_1.Career); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'FEEDBACK_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(feedback_entity_1.Feedback); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'NOTICE_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(notice_entity_1.Notice); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'NOTIFICATION_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(notification_entity_1.Notification); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'OFFER_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(offer_entity_1.Offer); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'OFFER_CATEGORY_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(offerCategory_entity_1.OfferCategory); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'SUBJECT_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(subject_entity_1.Subject); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'SUBJECT_CATEGORY_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(subjectCategory_entity_1.SubjectCategory); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'USER_SUBJECT_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(userSubject_entity_1.UserSubject); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'EXTRA_SCORE_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(extraScore_entity_1.ExtraScore); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'RESOURCE_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(resource_entity_1.Resource); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'RESOURCE_CATEGORY_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(resourceCategory_entity_1.ResourceCategory); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'BALANCE_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(balance_entity_1.Balance); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'OPINION_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(opinion_entity_1.Opinion); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'OPINION_TAG_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(opinionTag_entity_1.OpinionTag); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'OPINION_ANSWER_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(opinionAnswer_entity_1.OpinionAnswer); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'TAG_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(tag_entity_1.Tag); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'LOST_OBJECT_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(lostObject_entity_1.LostObject); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'CONFIG_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(config_entity_1.Config); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'GENERAL_NOTIFICATION_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(generalNotification_entity_1.GeneralNotification); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'SUBJECT_PARENT_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(subjectParent_entity_1.SubjectParent); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'REWARD_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(rewards_entity_1.Reward); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'REWARD_REQUEST_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(rewards_requests_entity_1.RewardRequest); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'SCHEDULED_PUSH_NOTIFICATION_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(scheduled_push_notification_entity_1.ScheduledPushNotification); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'REFERRAL_HISTORY_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(referralHistory_entity_1.ReferralHistory); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'EVENT_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(event_entity_1.Event); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'POST_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(post_entity_1.Post); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'COMMENT_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(comment_entity_1.Comment); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'VOTE_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(vote_entity_1.Vote); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'THREAD_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(thread_entity_1.Thread); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'ACTIONS_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(action_entity_1.Action); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'ACTIONS_USER_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(user_action_entity_1.UserAction); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'ACTIONS_TYPE_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(action_type_entity_1.ActionType); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'MODAL_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(modal_entity_1.Modal); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'USER_MODAL_INTERACTION_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(user_modal_interaction_entity_1.UserModalInteraction); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'PROMOTION_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(promotion_entity_1.Promotion); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'PROMOTION_INTERACTION_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(promotionInteraction_entity_1.PromotionInteraction); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'USER_INTERACTION_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(userInteraction_entity_1.UserInteraction); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'FACULTY_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(faculty_entity_1.Faculty); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'PAID_BANNER_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(paidBanner_entity_1.PaidBanner); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'FACULTY_CHANGE_REQUEST_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(faculty_change_request_entity_1.FacultyChangeRequest); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'ACADEMIC_EVENT_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(academicEvent_entity_1.AcademicEvent); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'AI_USAGE_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(aiUsage_entity_1.AiUsage); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'OPINION_REPORT_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(opinionReport_entity_1.OpinionReport); },
        inject: ['DbConnectionToken']
    },
    {
        provide: 'OPINION_USEFUL_REPOSITORY',
        useFactory: function (connection) { return connection.getRepository(opinionUseful_entity_1.OpinionUseful); },
        inject: ['DbConnectionToken']
    }
];
