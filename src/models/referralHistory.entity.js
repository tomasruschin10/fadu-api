"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ReferralHistory = void 0;
var typeorm_1 = require("typeorm");
var user_entity_1 = require("./user.entity");
var ReferralHistory = /** @class */ (function () {
    function ReferralHistory() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], ReferralHistory.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], ReferralHistory.prototype, "token");
    __decorate([
        (0, typeorm_1.Column)()
    ], ReferralHistory.prototype, "phoneId");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], ReferralHistory.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], ReferralHistory.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.referralHistory; }),
        (0, typeorm_1.JoinColumn)({
            name: 'token',
            referencedColumnName: 'referral_token'
        })
    ], ReferralHistory.prototype, "user");
    ReferralHistory = __decorate([
        (0, typeorm_1.Entity)({ name: 'referral_history' })
    ], ReferralHistory);
    return ReferralHistory;
}());
exports.ReferralHistory = ReferralHistory;
