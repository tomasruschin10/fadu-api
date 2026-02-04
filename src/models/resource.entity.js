"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Resource = void 0;
var typeorm_1 = require("typeorm");
var image_entity_1 = require("./image.entity");
var user_entity_1 = require("./user.entity");
var subject_entity_1 = require("./subject.entity");
var resourceCategory_entity_1 = require("./resourceCategory.entity");
var Resource = /** @class */ (function () {
    function Resource() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Resource.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Resource.prototype, "name");
    __decorate([
        (0, typeorm_1.Column)()
    ], Resource.prototype, "user_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Resource.prototype, "image_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Resource.prototype, "subject_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Resource.prototype, "url");
    __decorate([
        (0, typeorm_1.Column)({ type: 'longtext', nullable: true })
    ], Resource.prototype, "html");
    __decorate([
        (0, typeorm_1.Column)()
    ], Resource.prototype, "resource_category_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": false })
    ], Resource.prototype, "active");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Resource.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Resource.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'user_id',
            referencedColumnName: 'id'
        })
    ], Resource.prototype, "user");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return image_entity_1.Image; }, function (image) { return image.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'image_id',
            referencedColumnName: 'id'
        })
    ], Resource.prototype, "image");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return subject_entity_1.Subject; }, function (subject) { return subject.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'subject_id',
            referencedColumnName: 'id'
        })
    ], Resource.prototype, "subject");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return resourceCategory_entity_1.ResourceCategory; }, function (resourceCategory) { return resourceCategory.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'resource_category_id',
            referencedColumnName: 'id'
        })
    ], Resource.prototype, "resourceCategory");
    Resource = __decorate([
        (0, typeorm_1.Entity)({ name: 'resources' })
    ], Resource);
    return Resource;
}());
exports.Resource = Resource;
