"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Subject = void 0;
var typeorm_1 = require("typeorm");
var subjectCategory_entity_1 = require("./subjectCategory.entity");
var userSubject_entity_1 = require("./userSubject.entity");
var opinion_entity_1 = require("./opinion.entity");
var subjectParent_entity_1 = require("./subjectParent.entity");
var faculty_entity_1 = require("./faculty.entity");
var Subject = /** @class */ (function () {
    function Subject() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Subject.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Subject.prototype, "name");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Subject.prototype, "label");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Subject.prototype, "info");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Subject.prototype, "prefix");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Subject.prototype, "selective");
    __decorate([
        (0, typeorm_1.Column)("simple-array", { nullable: true })
    ], Subject.prototype, "selectiveSubjects");
    __decorate([
        (0, typeorm_1.Column)("simple-array", { nullable: true })
    ], Subject.prototype, "chairs");
    __decorate([
        (0, typeorm_1.Column)("json", { nullable: true })
    ], Subject.prototype, "conditions");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, type: 'int' })
    ], Subject.prototype, "points");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Subject.prototype, "department");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Subject.prototype, "url");
    __decorate([
        (0, typeorm_1.Column)()
    ], Subject.prototype, "subject_category_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], Subject.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Subject.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Subject.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return subjectCategory_entity_1.SubjectCategory; }, function (subjectCategory) { return subjectCategory.id; }, {
            onDelete: "CASCADE",
            onUpdate: "CASCADE"
        }),
        (0, typeorm_1.JoinColumn)({
            name: "subject_category_id",
            referencedColumnName: "id"
        })
    ], Subject.prototype, "subjectCategory");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return userSubject_entity_1.UserSubject; }, function (userSubject) { return userSubject.subject; }, {
            cascade: true
        }),
        (0, typeorm_1.JoinColumn)({
            name: "id",
            referencedColumnName: "subject_id"
        })
    ], Subject.prototype, "userSubject");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return opinion_entity_1.Opinion; }, function (opinions) { return opinions.subject; }, { cascade: true }),
        (0, typeorm_1.JoinColumn)({
            name: "id",
            referencedColumnName: "subject_id"
        })
    ], Subject.prototype, "opinions");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return subjectParent_entity_1.SubjectParent; }, function (subjectParent) { return subjectParent.subject; }, {
            cascade: true
        }),
        (0, typeorm_1.JoinColumn)({
            name: "id",
            referencedColumnName: "subject_id"
        })
    ], Subject.prototype, "subjectParent");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.subjects; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], Subject.prototype, "faculty");
    Subject = __decorate([
        (0, typeorm_1.Entity)({ name: "subjects" })
    ], Subject);
    return Subject;
}());
exports.Subject = Subject;
