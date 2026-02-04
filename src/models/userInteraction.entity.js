"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.UserInteraction = void 0;
var typeorm_1 = require("typeorm");
var user_entity_1 = require("./user.entity");
var promotion_entity_1 = require("./promotion.entity");
var notice_entity_1 = require("./notice.entity");
var advertisement_entity_1 = require("./advertisement.entity");
var modal_entity_1 = require("./modal.entity");
var offer_entity_1 = require("./offer.entity");
var paidBanner_entity_1 = require("./paidBanner.entity");
var UserInteraction = /** @class */ (function () {
    function UserInteraction() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], UserInteraction.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], UserInteraction.prototype, "user_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], UserInteraction.prototype, "promotion_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], UserInteraction.prototype, "news_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], UserInteraction.prototype, "advertisement_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], UserInteraction.prototype, "modal_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], UserInteraction.prototype, "offer_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], UserInteraction.prototype, "banner_id");
    __decorate([
        (0, typeorm_1.Column)({ type: 'enum', "enum": ['promotion', 'news', 'advertisement', 'modal', 'button', 'offer', 'banner'], nullable: false })
    ], UserInteraction.prototype, "content_type");
    __decorate([
        (0, typeorm_1.Column)({ type: 'enum', "enum": ['view', 'click', 'redeem', 'view_more', 'contact', 'search'], "default": 'view' })
    ], UserInteraction.prototype, "interaction_type");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], UserInteraction.prototype, "section_name");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], UserInteraction.prototype, "created_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.interactions; }),
        (0, typeorm_1.JoinColumn)({ name: 'user_id' })
    ], UserInteraction.prototype, "user");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return promotion_entity_1.Promotion; }, function (promotion) { return promotion.interactions; }),
        (0, typeorm_1.JoinColumn)({ name: 'promotion_id' })
    ], UserInteraction.prototype, "promotion");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return notice_entity_1.Notice; }, function (notice) { return notice.interactions; }),
        (0, typeorm_1.JoinColumn)({ name: 'news_id' })
    ], UserInteraction.prototype, "notice");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return advertisement_entity_1.Advertisement; }, function (advertisement) { return advertisement.interactions; }),
        (0, typeorm_1.JoinColumn)({ name: 'advertisement_id' })
    ], UserInteraction.prototype, "advertisement");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return modal_entity_1.Modal; }, function (modal) { return modal.interactions; }),
        (0, typeorm_1.JoinColumn)({ name: 'modal_id' })
    ], UserInteraction.prototype, "modal");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return offer_entity_1.Offer; }, function (offer) { return offer.interactions; }),
        (0, typeorm_1.JoinColumn)({ name: 'offer_id' })
    ], UserInteraction.prototype, "offer");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return paidBanner_entity_1.PaidBanner; }, function (PaidBanner) { return PaidBanner.interactions; }),
        (0, typeorm_1.JoinColumn)({ name: 'banner_id' })
    ], UserInteraction.prototype, "banner");
    UserInteraction = __decorate([
        (0, typeorm_1.Entity)({ name: 'user_interactions' })
    ], UserInteraction);
    return UserInteraction;
}());
exports.UserInteraction = UserInteraction;
