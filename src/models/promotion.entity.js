"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Promotion = void 0;
var typeorm_1 = require("typeorm");
var image_entity_1 = require("./image.entity");
var promotionInteraction_entity_1 = require("./promotionInteraction.entity");
var faculty_entity_1 = require("./faculty.entity");
var Promotion = /** @class */ (function () {
    function Promotion() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Promotion.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Promotion.prototype, "title");
    __decorate([
        (0, typeorm_1.Column)({ type: 'longtext' })
    ], Promotion.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)()
    ], Promotion.prototype, "discount_percentage");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Promotion.prototype, "coupon_code");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, type: 'timestamp' })
    ], Promotion.prototype, "featured_until");
    __decorate([
        (0, typeorm_1.Column)()
    ], Promotion.prototype, "start_date");
    __decorate([
        (0, typeorm_1.Column)()
    ], Promotion.prototype, "end_date");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Promotion.prototype, "url");
    __decorate([
        (0, typeorm_1.Column)()
    ], Promotion.prototype, "business_name");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Promotion.prototype, "image_id");
    __decorate([
        (0, typeorm_1.Column)({ "default": 0 })
    ], Promotion.prototype, "order");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Promotion.prototype, "terms_conditions");
    __decorate([
        (0, typeorm_1.Column)({ "default": false })
    ], Promotion.prototype, "is_featured");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], Promotion.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Promotion.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Promotion.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return image_entity_1.Image; }, function (image) { return image.id; }, { onDelete: 'SET NULL' }),
        (0, typeorm_1.JoinColumn)({
            name: 'image_id',
            referencedColumnName: 'id'
        })
    ], Promotion.prototype, "image");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return promotionInteraction_entity_1.PromotionInteraction; }, function (interaction) { return interaction.promotion; })
    ], Promotion.prototype, "interactions");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.promotions; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], Promotion.prototype, "faculty");
    Promotion = __decorate([
        (0, typeorm_1.Entity)({ name: 'promotions' })
    ], Promotion);
    return Promotion;
}());
exports.Promotion = Promotion;
