"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Opinion = void 0;
var typeorm_1 = require("typeorm");
var opinionTag_entity_1 = require("./opinionTag.entity");
var user_entity_1 = require("./user.entity");
var subject_entity_1 = require("./subject.entity");
var opinionAnswer_entity_1 = require("./opinionAnswer.entity");
var Opinion = /** @class */ (function () {
    function Opinion() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Opinion.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)({ "default": 1, type: 'boolean', nullable: true })
    ], Opinion.prototype, "anonymous");
    __decorate([
        (0, typeorm_1.Column)()
    ], Opinion.prototype, "title");
    __decorate([
        (0, typeorm_1.Column)({ type: 'longtext' })
    ], Opinion.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)()
    ], Opinion.prototype, "currentSchoolYear");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Opinion.prototype, "student_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Opinion.prototype, "subject_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Opinion.prototype, "professor");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Opinion.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Opinion.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return opinionTag_entity_1.OpinionTag; }, function (opinionTags) { return opinionTags.opinion; }, { cascade: true }),
        (0, typeorm_1.JoinColumn)({
            name: 'id',
            referencedColumnName: 'opinion_id'
        })
    ], Opinion.prototype, "opinionTags");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (student) { return student.id; }, { onDelete: 'SET NULL', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'student_id',
            referencedColumnName: 'id'
        })
    ], Opinion.prototype, "student");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return subject_entity_1.Subject; }, function (subject) { return subject.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'subject_id',
            referencedColumnName: 'id'
        })
    ], Opinion.prototype, "subject");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return opinionAnswer_entity_1.OpinionAnswer; }, function (answers) { return answers.opinion; }, { cascade: true }),
        (0, typeorm_1.JoinColumn)({
            name: 'id',
            referencedColumnName: 'opinion_id'
        })
    ], Opinion.prototype, "answers");
    Opinion = __decorate([
        (0, typeorm_1.Entity)({ name: 'opinions' })
    ], Opinion);
    return Opinion;
}());
exports.Opinion = Opinion;
