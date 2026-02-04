"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.StatisticsModule = void 0;
var common_1 = require("@nestjs/common");
var typeorm_1 = require("@nestjs/typeorm");
var statistics_controller_1 = require("./statistics.controller");
var statistics_service_1 = require("./statistics.service");
var opinion_entity_1 = require("../../models/opinion.entity");
var offer_entity_1 = require("../../models/offer.entity");
var promotion_entity_1 = require("../../models/promotion.entity");
var user_entity_1 = require("../../models/user.entity");
var StatisticsModule = /** @class */ (function () {
    function StatisticsModule() {
    }
    StatisticsModule = __decorate([
        (0, common_1.Module)({
            imports: [typeorm_1.TypeOrmModule.forFeature([opinion_entity_1.Opinion, offer_entity_1.Offer, promotion_entity_1.Promotion, user_entity_1.User])],
            controllers: [statistics_controller_1.StatisticsController],
            providers: [statistics_service_1.StatisticsService]
        })
    ], StatisticsModule);
    return StatisticsModule;
}());
exports.StatisticsModule = StatisticsModule;
