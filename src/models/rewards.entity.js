"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Reward = void 0;
var typeorm_1 = require("typeorm");
var rewards_requests_entity_1 = require("./rewards-requests.entity");
var status_enum_1 = require("@/controllers/rewards-requests/enum/status.enum");
var faculty_entity_1 = require("./faculty.entity");
var Reward = /** @class */ (function () {
    function Reward() {
    }
    Object.defineProperty(Reward.prototype, "amount_available", {
        get: function () {
            if (!this.rewardRequests)
                return 0;
            var notApprovedRequestsAmount = this.rewardRequests.filter(function (rewardRequest) { return rewardRequest.status !== status_enum_1.RewardsRequestStatus.REJECTED; });
            return this.amount - notApprovedRequestsAmount.length;
        },
        enumerable: false,
        configurable: true
    });
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Reward.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)({ unique: true })
    ], Reward.prototype, "name");
    __decorate([
        (0, typeorm_1.Column)({ type: 'longtext' })
    ], Reward.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)()
    ], Reward.prototype, "points_to_be_claimed");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null })
    ], Reward.prototype, "amount");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], Reward.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Reward.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Reward.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return rewards_requests_entity_1.RewardRequest; }, function (rewardRequest) { return rewardRequest.reward; }, { cascade: true }),
        (0, typeorm_1.JoinColumn)({
            name: 'id',
            referencedColumnName: 'reward_id'
        })
    ], Reward.prototype, "rewardRequests");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.rewards; }, { nullable: true }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], Reward.prototype, "faculty");
    Reward = __decorate([
        (0, typeorm_1.Entity)({ name: 'rewards' })
    ], Reward);
    return Reward;
}());
exports.Reward = Reward;
