"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.User = void 0;
var typeorm_1 = require("typeorm");
var career_entity_1 = require("./career.entity");
var image_entity_1 = require("./image.entity");
var userRole_entity_1 = require("./userRole.entity");
var opinion_entity_1 = require("./opinion.entity");
var rewards_requests_entity_1 = require("./rewards-requests.entity");
var referralHistory_entity_1 = require("./referralHistory.entity");
var vote_entity_1 = require("./vote.entity");
var post_entity_1 = require("./post.entity");
var comment_entity_1 = require("./comment.entity");
var thread_entity_1 = require("./thread.entity");
var user_action_entity_1 = require("./user-action.entity");
var promotionInteraction_entity_1 = require("./promotionInteraction.entity");
var userInteraction_entity_1 = require("./userInteraction.entity");
var faculty_entity_1 = require("./faculty.entity");
var User = /** @class */ (function () {
    function User() {
    }
    Object.defineProperty(User.prototype, "opinionCount", {
        // Custom attribute
        get: function () {
            return this.opinions ? this.opinions.length : 0;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(User.prototype, "rewardRequestsCount", {
        get: function () {
            return this.rewardRequests ? this.rewardRequests.length : 0;
        },
        enumerable: false,
        configurable: true
    });
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], User.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], User.prototype, "username");
    __decorate([
        (0, typeorm_1.Column)()
    ], User.prototype, "email");
    __decorate([
        (0, typeorm_1.Column)()
    ], User.prototype, "password");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], User.prototype, "name");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], User.prototype, "lastname");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], User.prototype, "phone");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], User.prototype, "instagram");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], User.prototype, "web");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], User.prototype, "uid");
    __decorate([
        (0, typeorm_1.Column)({ "default": 1, type: "boolean" })
    ], User.prototype, "active");
    __decorate([
        (0, typeorm_1.Column)({ "default": false })
    ], User.prototype, "google_user");
    __decorate([
        (0, typeorm_1.Column)({ "default": false })
    ], User.prototype, "apple_user");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], User.prototype, "career_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], User.prototype, "image_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], User.prototype, "remember_token");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], User.prototype, "device_token");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], User.prototype, "resetCode");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], User.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], User.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], User.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return image_entity_1.Image; }, function (image) { return image.id; }, {
            onDelete: "SET NULL",
            onUpdate: "CASCADE"
        }),
        (0, typeorm_1.JoinColumn)({
            name: "image_id",
            referencedColumnName: "id"
        })
    ], User.prototype, "image");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return career_entity_1.Career; }, function (career) { return career.id; }, {
            onDelete: "SET NULL",
            onUpdate: "CASCADE"
        }),
        (0, typeorm_1.JoinColumn)({
            name: "career_id",
            referencedColumnName: "id"
        })
    ], User.prototype, "career");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return userRole_entity_1.UserRole; }, function (userRole) { return userRole.user; }, { cascade: true }),
        (0, typeorm_1.JoinColumn)({
            name: "id",
            referencedColumnName: "user_id"
        })
    ], User.prototype, "userRole");
    __decorate([
        (0, typeorm_1.Column)({ "default": false })
    ], User.prototype, "isConfirm");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], User.prototype, "emailConfirmationCode");
    __decorate([
        (0, typeorm_1.Column)({ type: 'timestamp', nullable: true })
    ], User.prototype, "emailConfirmationCodeGeneratedAt");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true }),
        (0, typeorm_1.Index)() // Añadir índice a la columna referral_token
    ], User.prototype, "referral_token");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return opinion_entity_1.Opinion; }, function (opinion) { return opinion.student; }, { cascade: true }),
        (0, typeorm_1.JoinColumn)({
            name: 'id',
            referencedColumnName: 'student_id'
        })
    ], User.prototype, "opinions");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return rewards_requests_entity_1.RewardRequest; }, function (rewardRequest) { return rewardRequest.user; }, { cascade: true }),
        (0, typeorm_1.JoinColumn)({
            name: 'id',
            referencedColumnName: 'user_id'
        })
    ], User.prototype, "rewardRequests");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return referralHistory_entity_1.ReferralHistory; }, function (referralHistory) { return referralHistory.user; }, { cascade: true }),
        (0, typeorm_1.JoinColumn)({
            name: 'referral_token',
            referencedColumnName: 'token'
        })
    ], User.prototype, "referralHistory");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return post_entity_1.Post; }, function (post) { return post.user; })
    ], User.prototype, "posts");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return comment_entity_1.Comment; }, function (comment) { return comment.user; })
    ], User.prototype, "comments");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return vote_entity_1.Vote; }, function (vote) { return vote.user; })
    ], User.prototype, "votes");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return thread_entity_1.Thread; }, function (thread) { return thread.moderator; })
    ], User.prototype, "moderatedThreads");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return thread_entity_1.Thread; }, function (thread) { return thread.user; })
    ], User.prototype, "createdThreads");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return user_action_entity_1.UserAction; }, function (userAction) { return userAction.user; })
    ], User.prototype, "userActions");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return promotionInteraction_entity_1.PromotionInteraction; }, function (interaction) { return interaction.user; })
    ], User.prototype, "promotionInteractions");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return userInteraction_entity_1.UserInteraction; }, function (interaction) { return interaction.user; })
    ], User.prototype, "interactions");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.users; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], User.prototype, "faculty");
    User = __decorate([
        (0, typeorm_1.Entity)({ name: "users" })
    ], User);
    return User;
}());
exports.User = User;
