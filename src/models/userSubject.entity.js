"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.UserSubject = void 0;
var typeorm_1 = require("typeorm");
var user_entity_1 = require("./user.entity");
var subject_entity_1 = require("./subject.entity");
var extraScore_entity_1 = require("./extraScore.entity");
var UserSubject = /** @class */ (function () {
    function UserSubject() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], UserSubject.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], UserSubject.prototype, "user_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], UserSubject.prototype, "subject_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], UserSubject.prototype, "score");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], UserSubject.prototype, "chair");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], UserSubject.prototype, "requirement");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], UserSubject.prototype, "qualityOfTeachers");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], UserSubject.prototype, "practicalJobs");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], UserSubject.prototype, "cost");
    __decorate([
        (0, typeorm_1.Column)({ "default": 0, type: 'boolean' })
    ], UserSubject.prototype, "finish");
    __decorate([
        (0, typeorm_1.Column)({ type: 'varchar', length: 20, nullable: true })
    ], UserSubject.prototype, "status");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], UserSubject.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], UserSubject.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'user_id',
            referencedColumnName: 'id'
        })
    ], UserSubject.prototype, "user");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return subject_entity_1.Subject; }, function (subject) { return subject.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'subject_id',
            referencedColumnName: 'id'
        })
    ], UserSubject.prototype, "subject");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return extraScore_entity_1.ExtraScore; }, function (extra_score) { return extra_score.user_subject; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'id',
            referencedColumnName: 'extra_score_id'
        })
    ], UserSubject.prototype, "extra_score");
    UserSubject = __decorate([
        (0, typeorm_1.Entity)({ name: 'user_subjects' })
    ], UserSubject);
    return UserSubject;
}());
exports.UserSubject = UserSubject;
