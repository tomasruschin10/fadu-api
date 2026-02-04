"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.SubjectParent = void 0;
var typeorm_1 = require("typeorm");
var subject_entity_1 = require("./subject.entity");
var SubjectParent = /** @class */ (function () {
    function SubjectParent() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], SubjectParent.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], SubjectParent.prototype, "subject_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], SubjectParent.prototype, "subject_parent_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], SubjectParent.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], SubjectParent.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return subject_entity_1.Subject; }, function (subject) { return subject.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'subject_id',
            referencedColumnName: 'id'
        })
    ], SubjectParent.prototype, "subject");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return subject_entity_1.Subject; }, function (parent) { return parent.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'subject_parent_id',
            referencedColumnName: 'id'
        })
    ], SubjectParent.prototype, "parent");
    __decorate([
        (0, typeorm_1.Column)("simple-array", { nullable: true })
    ], SubjectParent.prototype, "orCorrelative");
    SubjectParent = __decorate([
        (0, typeorm_1.Entity)({ name: 'subject_parents' })
    ], SubjectParent);
    return SubjectParent;
}());
exports.SubjectParent = SubjectParent;
