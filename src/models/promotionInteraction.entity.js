"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.PromotionInteraction = void 0;
var typeorm_1 = require("typeorm");
var user_entity_1 = require("./user.entity");
var promotion_entity_1 = require("./promotion.entity");
var PromotionInteraction = /** @class */ (function () {
    function PromotionInteraction() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], PromotionInteraction.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], PromotionInteraction.prototype, "user_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], PromotionInteraction.prototype, "promotion_id");
    __decorate([
        (0, typeorm_1.Column)({ type: 'enum', "enum": ['view', 'click', 'redeem'], "default": 'view' })
    ], PromotionInteraction.prototype, "interaction_type");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], PromotionInteraction.prototype, "created_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.promotionInteractions; }),
        (0, typeorm_1.JoinColumn)({ name: 'user_id' })
    ], PromotionInteraction.prototype, "user");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return promotion_entity_1.Promotion; }, function (promotion) { return promotion.interactions; }),
        (0, typeorm_1.JoinColumn)({ name: 'promotion_id' })
    ], PromotionInteraction.prototype, "promotion");
    PromotionInteraction = __decorate([
        (0, typeorm_1.Entity)({ name: 'promotion_interactions' })
    ], PromotionInteraction);
    return PromotionInteraction;
}());
exports.PromotionInteraction = PromotionInteraction;
