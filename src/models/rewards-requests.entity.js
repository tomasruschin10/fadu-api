"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.RewardRequest = void 0;
var typeorm_1 = require("typeorm");
var rewards_entity_1 = require("./rewards.entity");
var user_entity_1 = require("./user.entity");
var status_enum_1 = require("@/controllers/rewards-requests/enum/status.enum");
var RewardRequest = /** @class */ (function () {
    function RewardRequest() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], RewardRequest.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)({
            type: 'enum',
            "enum": status_enum_1.RewardsRequestStatus,
            "default": status_enum_1.RewardsRequestStatus.PENDING
        })
    ], RewardRequest.prototype, "status");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return rewards_entity_1.Reward; }, function (reward) { return reward.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'reward_id',
            referencedColumnName: 'id'
        })
    ], RewardRequest.prototype, "reward");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'user_id',
            referencedColumnName: 'id'
        })
    ], RewardRequest.prototype, "user");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], RewardRequest.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], RewardRequest.prototype, "updated_at");
    RewardRequest = __decorate([
        (0, typeorm_1.Entity)({ name: 'rewards_requests' })
    ], RewardRequest);
    return RewardRequest;
}());
exports.RewardRequest = RewardRequest;
