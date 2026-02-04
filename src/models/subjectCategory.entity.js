"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.SubjectCategory = void 0;
var typeorm_1 = require("typeorm");
var career_entity_1 = require("./career.entity");
var subject_entity_1 = require("./subject.entity");
var faculty_entity_1 = require("./faculty.entity");
var SubjectCategory = /** @class */ (function () {
    function SubjectCategory() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], SubjectCategory.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], SubjectCategory.prototype, "name");
    __decorate([
        (0, typeorm_1.Column)()
    ], SubjectCategory.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)()
    ], SubjectCategory.prototype, "career_id");
    __decorate([
        (0, typeorm_1.Column)({ type: "numeric", "default": 0 })
    ], SubjectCategory.prototype, "year");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], SubjectCategory.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], SubjectCategory.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], SubjectCategory.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return career_entity_1.Career; }, function (career) { return career.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'career_id',
            referencedColumnName: 'id'
        })
    ], SubjectCategory.prototype, "career");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return subject_entity_1.Subject; }, function (subject) { return subject.subjectCategory; }, { cascade: true }),
        (0, typeorm_1.JoinColumn)({
            name: 'id',
            referencedColumnName: 'subject_category_id'
        })
    ], SubjectCategory.prototype, "subject");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.subjectsCategories; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], SubjectCategory.prototype, "faculty");
    SubjectCategory = __decorate([
        (0, typeorm_1.Entity)({ name: 'subject_categories' })
    ], SubjectCategory);
    return SubjectCategory;
}());
exports.SubjectCategory = SubjectCategory;
