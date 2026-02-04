"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.OpinionTag = void 0;
var typeorm_1 = require("typeorm");
var opinion_entity_1 = require("./opinion.entity");
var tag_entity_1 = require("./tag.entity");
var OpinionTag = /** @class */ (function () {
    function OpinionTag() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], OpinionTag.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], OpinionTag.prototype, "opinion_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], OpinionTag.prototype, "tag_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], OpinionTag.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], OpinionTag.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return opinion_entity_1.Opinion; }, function (opinion) { return opinion.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'opinion_id',
            referencedColumnName: 'id'
        })
    ], OpinionTag.prototype, "opinion");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return tag_entity_1.Tag; }, function (tag) { return tag.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'tag_id',
            referencedColumnName: 'id'
        })
    ], OpinionTag.prototype, "tag");
    OpinionTag = __decorate([
        (0, typeorm_1.Entity)({ name: 'opinion_tags' })
    ], OpinionTag);
    return OpinionTag;
}());
exports.OpinionTag = OpinionTag;
