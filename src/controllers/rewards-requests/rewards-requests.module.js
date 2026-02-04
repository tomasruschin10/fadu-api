"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.RewardsRequestsModule = void 0;
var common_1 = require("@nestjs/common");
var rewards_requests_controller_1 = require("./rewards-requests.controller");
var shared_module_1 = require("../../modules/shared/shared.module");
var rewards_requests_service_1 = require("./rewards-requests.service");
var rewards_service_1 = require("../rewards/rewards.service");
var passport_1 = require("@nestjs/passport");
var user_service_1 = require("../user/user.service");
var push_notifications_service_1 = require("../push-notifications/push-notifications.service");
var userAction_service_1 = require("../userAction/userAction.service");
var RewardsRequestsModule = /** @class */ (function () {
    function RewardsRequestsModule() {
    }
    RewardsRequestsModule = __decorate([
        (0, common_1.Module)({
            controllers: [rewards_requests_controller_1.RewardsRequestsController],
            imports: [passport_1.PassportModule, shared_module_1.SharedModule],
            providers: [rewards_requests_service_1.RewardsRequestsService, rewards_service_1.RewardsService, user_service_1.UserService, push_notifications_service_1.PushNotificationsService, userAction_service_1.UserActionService]
        })
    ], RewardsRequestsModule);
    return RewardsRequestsModule;
}());
exports.RewardsRequestsModule = RewardsRequestsModule;
