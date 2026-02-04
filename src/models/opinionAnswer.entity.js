"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.OpinionAnswer = void 0;
var typeorm_1 = require("typeorm");
var opinion_entity_1 = require("./opinion.entity");
var user_entity_1 = require("./user.entity");
var OpinionAnswer = /** @class */ (function () {
    function OpinionAnswer() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], OpinionAnswer.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], OpinionAnswer.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)()
    ], OpinionAnswer.prototype, "opinion_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], OpinionAnswer.prototype, "student_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], OpinionAnswer.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], OpinionAnswer.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return opinion_entity_1.Opinion; }, function (opinion) { return opinion.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'opinion_id',
            referencedColumnName: 'id'
        })
    ], OpinionAnswer.prototype, "opinion");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (student) { return student.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'student_id',
            referencedColumnName: 'id'
        })
    ], OpinionAnswer.prototype, "student");
    OpinionAnswer = __decorate([
        (0, typeorm_1.Entity)({ name: 'opinion_answers' })
    ], OpinionAnswer);
    return OpinionAnswer;
}());
exports.OpinionAnswer = OpinionAnswer;
