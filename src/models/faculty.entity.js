"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Faculty = void 0;
var typeorm_1 = require("typeorm");
var image_entity_1 = require("./image.entity");
var career_entity_1 = require("./career.entity");
var user_entity_1 = require("./user.entity");
var event_entity_1 = require("./event.entity");
var advertisement_entity_1 = require("./advertisement.entity");
var modal_entity_1 = require("./modal.entity");
var offer_entity_1 = require("./offer.entity");
var thread_entity_1 = require("./thread.entity");
var post_entity_1 = require("./post.entity");
var subject_entity_1 = require("./subject.entity");
var subjectCategory_entity_1 = require("./subjectCategory.entity");
var notice_entity_1 = require("./notice.entity");
var rewards_entity_1 = require("./rewards.entity");
var promotion_entity_1 = require("./promotion.entity");
var Faculty = /** @class */ (function () {
    function Faculty() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Faculty.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Faculty.prototype, "title");
    __decorate([
        (0, typeorm_1.Column)({ type: 'longtext' })
    ], Faculty.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Faculty.prototype, "image_id");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return image_entity_1.Image; }, function (image) { return image.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'image_id',
            referencedColumnName: 'id'
        })
    ], Faculty.prototype, "image");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Faculty.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Faculty.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return career_entity_1.Career; }, function (career) { return career.faculty; })
    ], Faculty.prototype, "careers");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return user_entity_1.User; }, function (user) { return user.faculty; })
    ], Faculty.prototype, "users");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return event_entity_1.Event; }, function (event) { return event.faculty; })
    ], Faculty.prototype, "events");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return advertisement_entity_1.Advertisement; }, function (advertisement) { return advertisement.faculty; })
    ], Faculty.prototype, "advertisements");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return modal_entity_1.Modal; }, function (modal) { return modal.faculty; })
    ], Faculty.prototype, "modals");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return offer_entity_1.Offer; }, function (offer) { return offer.faculty; })
    ], Faculty.prototype, "offers");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return thread_entity_1.Thread; }, function (thread) { return thread.faculty; })
    ], Faculty.prototype, "threads");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return post_entity_1.Post; }, function (post) { return post.faculty; })
    ], Faculty.prototype, "posts");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return subject_entity_1.Subject; }, function (subject) { return subject.faculty; })
    ], Faculty.prototype, "subjects");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return subjectCategory_entity_1.SubjectCategory; }, function (subjectCategory) { return subjectCategory.faculty; })
    ], Faculty.prototype, "subjectsCategories");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return notice_entity_1.Notice; }, function (notice) { return notice.faculty; })
    ], Faculty.prototype, "notices");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return rewards_entity_1.Reward; }, function (reward) { return reward.faculty; })
    ], Faculty.prototype, "rewards");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return promotion_entity_1.Promotion; }, function (promotion) { return promotion.faculty; })
    ], Faculty.prototype, "promotions");
    Faculty = __decorate([
        (0, typeorm_1.Entity)({ name: 'faculties' })
    ], Faculty);
    return Faculty;
}());
exports.Faculty = Faculty;
