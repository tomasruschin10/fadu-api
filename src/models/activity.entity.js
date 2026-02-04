"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Activity = void 0;
var typeorm_1 = require("typeorm");
var user_entity_1 = require("./user.entity");
var Activity = /** @class */ (function () {
    function Activity() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Activity.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Activity.prototype, "user_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Activity.prototype, "action");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Activity.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Activity.prototype, "subject_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Activity.prototype, "opinions_count");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Activity.prototype, "title");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Activity.prototype, "type");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Activity.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Activity.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'user_id',
            referencedColumnName: 'id'
        })
    ], Activity.prototype, "user");
    Activity = __decorate([
        (0, typeorm_1.Entity)({ name: 'activities' })
    ], Activity);
    return Activity;
}());
exports.Activity = Activity;
