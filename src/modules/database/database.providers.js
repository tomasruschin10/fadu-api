"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var _a;
exports.__esModule = true;
exports.databaseProviders = exports.DatabaseConnection = exports.extendDatabaseConfig = exports.SERVER_CONFIG = exports.env = void 0;
var user_entity_1 = require("../../models/user.entity");
var typeorm_1 = require("typeorm");
require("../../config.loader"); // Cargar dotenv PRIMERO
var config = require("config");
var image_entity_1 = require("../../models/image.entity");
var role_entity_1 = require("../../models/role.entity");
var userRole_entity_1 = require("../../models/userRole.entity");
var activity_entity_1 = require("../../models/activity.entity");
var advertisement_entity_1 = require("../../models/advertisement.entity");
var career_entity_1 = require("../../models/career.entity");
var feedback_entity_1 = require("../../models/feedback.entity");
var notice_entity_1 = require("../../models/notice.entity");
var notification_entity_1 = require("../../models/notification.entity");
var offerCategory_entity_1 = require("../../models/offerCategory.entity");
var offer_entity_1 = require("../../models/offer.entity");
var subjectCategory_entity_1 = require("../../models/subjectCategory.entity");
var subject_entity_1 = require("../../models/subject.entity");
var userSubject_entity_1 = require("../../models/userSubject.entity");
var resourceCategory_entity_1 = require("../../models/resourceCategory.entity");
var resource_entity_1 = require("../../models/resource.entity");
var partner_entity_1 = require("../../models/partner.entity");
var balance_entity_1 = require("../../models/balance.entity");
var tag_entity_1 = require("../../models/tag.entity");
var opinionTag_entity_1 = require("../../models/opinionTag.entity");
var opinion_entity_1 = require("../../models/opinion.entity");
var opinionAnswer_entity_1 = require("../../models/opinionAnswer.entity");
var lostObject_entity_1 = require("../../models/lostObject.entity");
var extraScore_entity_1 = require("../../models/extraScore.entity");
var config_entity_1 = require("../../models/config.entity");
var generalNotification_entity_1 = require("../../models/generalNotification.entity");
var subjectParent_entity_1 = require("../../models/subjectParent.entity");
var rewards_entity_1 = require("../../models/rewards.entity");
var rewards_requests_entity_1 = require("../../models/rewards-requests.entity");
var scheduled_push_notification_entity_1 = require("../../models/scheduled_push_notification.entity");
var referralHistory_entity_1 = require("../../models/referralHistory.entity");
var event_entity_1 = require("../../models/event.entity");
var thread_entity_1 = require("../../models/thread.entity");
var post_entity_1 = require("../../models/post.entity");
var comment_entity_1 = require("../../models/comment.entity");
var vote_entity_1 = require("../../models/vote.entity");
var action_entity_1 = require("../../models/action.entity");
var user_action_entity_1 = require("../../models/user-action.entity");
var action_type_entity_1 = require("../../models/action-type.entity");
var modal_entity_1 = require("../../models/modal.entity");
var user_modal_interaction_entity_1 = require("../../models/user-modal-interaction.entity");
var promotion_entity_1 = require("../../models/promotion.entity");
var promotionInteraction_entity_1 = require("../../models/promotionInteraction.entity");
var userInteraction_entity_1 = require("../../models/userInteraction.entity");
var faculty_entity_1 = require("../../models/faculty.entity");
var paidBanner_entity_1 = require("@/models/paidBanner.entity");
var faculty_change_request_entity_1 = require("@/models/faculty-change-request.entity");
var academicEvent_entity_1 = require("../../models/academicEvent.entity");
var aiUsage_entity_1 = require("../../models/aiUsage.entity");
var opinionReport_entity_1 = require("../../models/opinionReport.entity");
exports.env = (_a = process.env.NODE_ENV) !== null && _a !== void 0 ? _a : 'development';
exports.SERVER_CONFIG = {
    db: {
        type: 'mysql',
        host: process.env.DB_HOST || config.get("database.host") || 'localhost',
        port: parseInt(process.env.DB_PORT || String(config.get("database.port") || 3306)),
        username: process.env.DB_USERNAME || config.get("database.username") || 'root',
        password: process.env.DB_PASSWORD || config.get("database.password") || 'password',
        database: process.env.DB_DATABASE || config.get("database.database") || 'muyfadu',
        logging: false,
        synchronize: false,
        autoLoadEntities: true
    }
};
console.log({ SERVER_CONFIG: exports.SERVER_CONFIG });
function extendDatabaseConfig(source) {
    var DB_CONFIG = {};
    Object.assign(DB_CONFIG, source.db, {
        entities: [
            user_entity_1.User, image_entity_1.Image, role_entity_1.Role, userRole_entity_1.UserRole, activity_entity_1.Activity, partner_entity_1.Partner, advertisement_entity_1.Advertisement, career_entity_1.Career,
            feedback_entity_1.Feedback, notice_entity_1.Notice, notification_entity_1.Notification, offerCategory_entity_1.OfferCategory, offer_entity_1.Offer, subjectCategory_entity_1.SubjectCategory,
            subject_entity_1.Subject, userSubject_entity_1.UserSubject, extraScore_entity_1.ExtraScore, resourceCategory_entity_1.ResourceCategory, resource_entity_1.Resource,
            balance_entity_1.Balance, opinion_entity_1.Opinion, tag_entity_1.Tag, opinionTag_entity_1.OpinionTag, opinionAnswer_entity_1.OpinionAnswer, lostObject_entity_1.LostObject, config_entity_1.Config, generalNotification_entity_1.GeneralNotification, subjectParent_entity_1.SubjectParent, rewards_entity_1.Reward, rewards_requests_entity_1.RewardRequest, scheduled_push_notification_entity_1.ScheduledPushNotification, referralHistory_entity_1.ReferralHistory,
            event_entity_1.Event, thread_entity_1.Thread, post_entity_1.Post, comment_entity_1.Comment, vote_entity_1.Vote, action_entity_1.Action, user_action_entity_1.UserAction, action_type_entity_1.ActionType, modal_entity_1.Modal, user_modal_interaction_entity_1.UserModalInteraction, promotion_entity_1.Promotion, promotionInteraction_entity_1.PromotionInteraction, userInteraction_entity_1.UserInteraction,
            faculty_entity_1.Faculty, paidBanner_entity_1.PaidBanner, faculty_change_request_entity_1.FacultyChangeRequest,
            academicEvent_entity_1.AcademicEvent, aiUsage_entity_1.AiUsage, opinionReport_entity_1.OpinionReport,
        ]
    });
    return DB_CONFIG;
}
exports.extendDatabaseConfig = extendDatabaseConfig;
exports.DatabaseConnection = extendDatabaseConfig(exports.SERVER_CONFIG);
console.log(exports.DatabaseConnection);
exports.databaseProviders = [
    {
        provide: "DbConnectionToken",
        useFactory: function () { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, typeorm_1.createConnection)(extendDatabaseConfig(exports.SERVER_CONFIG))];
                case 1: return [2 /*return*/, _a.sent()];
            }
        }); }); }
    }
];
