"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Offer = void 0;
var typeorm_1 = require("typeorm");
var image_entity_1 = require("./image.entity");
var offerCategory_entity_1 = require("./offerCategory.entity");
var partner_entity_1 = require("./partner.entity");
var career_entity_1 = require("./career.entity");
var userInteraction_entity_1 = require("./userInteraction.entity");
var faculty_entity_1 = require("./faculty.entity");
var Offer = /** @class */ (function () {
    function Offer() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Offer.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": 0 })
    ], Offer.prototype, "point");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Offer.prototype, "title");
    __decorate([
        (0, typeorm_1.Column)()
    ], Offer.prototype, "offer_category_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, type: 'longtext' })
    ], Offer.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Offer.prototype, "url");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Offer.prototype, "career_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Offer.prototype, "partner_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Offer.prototype, "user_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Offer.prototype, "image_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": false })
    ], Offer.prototype, "approved");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Offer.prototype, "name");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Offer.prototype, "company");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Offer.prototype, "phone");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Offer.prototype, "email");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Offer.prototype, "start_date");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Offer.prototype, "end_date");
    __decorate([
        (0, typeorm_1.Column)({ "default": 0 })
    ], Offer.prototype, "order");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], Offer.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Offer.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Offer.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return offerCategory_entity_1.OfferCategory; }, function (offerCategory) { return offerCategory.id; }, { onDelete: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'offer_category_id',
            referencedColumnName: 'id'
        })
    ], Offer.prototype, "offerCategory");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return image_entity_1.Image; }, function (image) { return image.offer; }, { onDelete: 'CASCADE' })
    ], Offer.prototype, "images");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return partner_entity_1.Partner; }, function (partner) { return partner.id; }, { onDelete: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'partner_id',
            referencedColumnName: 'id'
        })
    ], Offer.prototype, "partner");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return career_entity_1.Career; }, function (career) { return career.id; }, { onDelete: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'career_id',
            referencedColumnName: 'id'
        })
    ], Offer.prototype, "career");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return userInteraction_entity_1.UserInteraction; }, function (interaction) { return interaction.offer; }, { onDelete: 'CASCADE' })
    ], Offer.prototype, "interactions");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.offers; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], Offer.prototype, "faculty");
    Offer = __decorate([
        (0, typeorm_1.Entity)({ name: 'offers' })
    ], Offer);
    return Offer;
}());
exports.Offer = Offer;
