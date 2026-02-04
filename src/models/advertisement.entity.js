"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Advertisement = void 0;
var typeorm_1 = require("typeorm");
var image_entity_1 = require("./image.entity");
var career_entity_1 = require("./career.entity");
var partner_entity_1 = require("./partner.entity");
var userInteraction_entity_1 = require("./userInteraction.entity");
var promotion_entity_1 = require("./promotion.entity");
var faculty_entity_1 = require("./faculty.entity");
var Advertisement = /** @class */ (function () {
    function Advertisement() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Advertisement.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Advertisement.prototype, "career_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Advertisement.prototype, "promotion_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: false, "default": 'titulo default' })
    ], Advertisement.prototype, "title");
    __decorate([
        (0, typeorm_1.Column)()
    ], Advertisement.prototype, "partner_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Advertisement.prototype, "image_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Advertisement.prototype, "url");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Advertisement.prototype, "key");
    __decorate([
        (0, typeorm_1.Column)({ type: 'datetime' })
    ], Advertisement.prototype, "date_start");
    __decorate([
        (0, typeorm_1.Column)({ type: 'datetime' })
    ], Advertisement.prototype, "date_end");
    __decorate([
        (0, typeorm_1.Column)({ "default": 0 })
    ], Advertisement.prototype, "order");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], Advertisement.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Advertisement.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Advertisement.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return image_entity_1.Image; }, function (image) { return image.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'image_id',
            referencedColumnName: 'id'
        })
    ], Advertisement.prototype, "image");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return career_entity_1.Career; }, function (career) { return career.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'career_id',
            referencedColumnName: 'id'
        })
    ], Advertisement.prototype, "career");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return promotion_entity_1.Promotion; }, function (promotion) { return promotion.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'promotion_id',
            referencedColumnName: 'id'
        })
    ], Advertisement.prototype, "promotion");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return partner_entity_1.Partner; }, function (partner) { return partner.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'partner_id',
            referencedColumnName: 'id'
        })
    ], Advertisement.prototype, "partner");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return userInteraction_entity_1.UserInteraction; }, function (interaction) { return interaction.advertisement; }, { onDelete: 'CASCADE' })
    ], Advertisement.prototype, "interactions");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.advertisements; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], Advertisement.prototype, "faculty");
    Advertisement = __decorate([
        (0, typeorm_1.Entity)({ name: 'advertisements' })
    ], Advertisement);
    return Advertisement;
}());
exports.Advertisement = Advertisement;
