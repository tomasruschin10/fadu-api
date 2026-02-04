"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Notice = void 0;
var typeorm_1 = require("typeorm");
var image_entity_1 = require("./image.entity");
var userInteraction_entity_1 = require("./userInteraction.entity");
var promotion_entity_1 = require("./promotion.entity");
var faculty_entity_1 = require("./faculty.entity");
var Notice = /** @class */ (function () {
    function Notice() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Notice.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Notice.prototype, "name");
    __decorate([
        (0, typeorm_1.Column)('text')
    ], Notice.prototype, "url");
    __decorate([
        (0, typeorm_1.Column)()
    ], Notice.prototype, "image_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Notice.prototype, "promotion_id");
    __decorate([
        (0, typeorm_1.Column)({ type: 'datetime' })
    ], Notice.prototype, "date_start");
    __decorate([
        (0, typeorm_1.Column)({ type: 'datetime' })
    ], Notice.prototype, "date_end");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], Notice.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Notice.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Notice.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return image_entity_1.Image; }, function (image) { return image.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'image_id',
            referencedColumnName: 'id'
        })
    ], Notice.prototype, "image");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return promotion_entity_1.Promotion; }, function (promotion) { return promotion.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'promotion_id',
            referencedColumnName: 'id'
        })
    ], Notice.prototype, "promotion");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return userInteraction_entity_1.UserInteraction; }, function (interaction) { return interaction.notice; })
    ], Notice.prototype, "interactions");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.notices; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], Notice.prototype, "faculty");
    Notice = __decorate([
        (0, typeorm_1.Entity)({ name: 'notices' })
    ], Notice);
    return Notice;
}());
exports.Notice = Notice;
