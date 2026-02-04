"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Modal = void 0;
var typeorm_1 = require("typeorm");
var image_entity_1 = require("./image.entity");
var career_entity_1 = require("./career.entity");
var userInteraction_entity_1 = require("./userInteraction.entity");
var faculty_entity_1 = require("./faculty.entity");
var Modal = /** @class */ (function () {
    function Modal() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Modal.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Modal.prototype, "title");
    __decorate([
        (0, typeorm_1.Column)('text')
    ], Modal.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Modal.prototype, "link");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Modal.prototype, "image_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Modal.prototype, "icon_type");
    __decorate([
        (0, typeorm_1.Column)({ "default": true })
    ], Modal.prototype, "is_active");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Modal.prototype, "career_id");
    __decorate([
        (0, typeorm_1.Column)({ type: 'datetime', nullable: true })
    ], Modal.prototype, "date_start");
    __decorate([
        (0, typeorm_1.Column)({ type: 'datetime', nullable: true })
    ], Modal.prototype, "date_end");
    __decorate([
        (0, typeorm_1.Column)({ "default": 0 })
    ], Modal.prototype, "display_frequency");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], Modal.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Modal.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Modal.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return image_entity_1.Image; }, function (image) { return image.id; }, { onDelete: 'SET NULL', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'image_id',
            referencedColumnName: 'id'
        })
    ], Modal.prototype, "image");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return career_entity_1.Career; }, function (career) { return career.id; }, { onDelete: 'SET NULL', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'career_id',
            referencedColumnName: 'id'
        })
    ], Modal.prototype, "career");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return userInteraction_entity_1.UserInteraction; }, function (interaction) { return interaction.modal; }, { onDelete: 'CASCADE' })
    ], Modal.prototype, "interactions");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.modals; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], Modal.prototype, "faculty");
    Modal = __decorate([
        (0, typeorm_1.Entity)({ name: 'modals' })
    ], Modal);
    return Modal;
}());
exports.Modal = Modal;
