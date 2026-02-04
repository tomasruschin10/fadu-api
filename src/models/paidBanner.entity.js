"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.PaidBanner = void 0;
var typeorm_1 = require("typeorm");
var image_entity_1 = require("./image.entity");
var career_entity_1 = require("./career.entity");
var faculty_entity_1 = require("./faculty.entity");
var paidBanner_enum_1 = require("@/controllers/paidBanner/paidBanner.enum");
var userInteraction_entity_1 = require("./userInteraction.entity");
var PaidBanner = /** @class */ (function () {
    function PaidBanner() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], PaidBanner.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], PaidBanner.prototype, "title");
    __decorate([
        (0, typeorm_1.Column)()
    ], PaidBanner.prototype, "image_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], PaidBanner.prototype, "url");
    __decorate([
        (0, typeorm_1.Column)({
            type: 'enum',
            "enum": paidBanner_enum_1.BannerLocation,
            "default": paidBanner_enum_1.BannerLocation.ALL
        })
    ], PaidBanner.prototype, "location");
    __decorate([
        (0, typeorm_1.Column)({ type: 'datetime' })
    ], PaidBanner.prototype, "date_start");
    __decorate([
        (0, typeorm_1.Column)({ type: 'datetime' })
    ], PaidBanner.prototype, "date_end");
    __decorate([
        (0, typeorm_1.Column)({ "default": 0 })
    ], PaidBanner.prototype, "order");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], PaidBanner.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], PaidBanner.prototype, "career_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], PaidBanner.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], PaidBanner.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return image_entity_1.Image; }, function (image) { return image.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'image_id',
            referencedColumnName: 'id'
        })
    ], PaidBanner.prototype, "image");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], PaidBanner.prototype, "faculty");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return career_entity_1.Career; }, function (career) { return career.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'career_id',
            referencedColumnName: 'id'
        })
    ], PaidBanner.prototype, "career");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return userInteraction_entity_1.UserInteraction; }, function (interaction) { return interaction.banner; }, { onDelete: 'CASCADE' })
    ], PaidBanner.prototype, "interactions");
    PaidBanner = __decorate([
        (0, typeorm_1.Entity)({ name: 'paid_banners' })
    ], PaidBanner);
    return PaidBanner;
}());
exports.PaidBanner = PaidBanner;
