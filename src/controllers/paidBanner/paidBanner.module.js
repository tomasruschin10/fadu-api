"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.PaidBannerModule = void 0;
var common_1 = require("@nestjs/common");
var shared_module_1 = require("../../modules/shared/shared.module");
var passport_1 = require("@nestjs/passport");
var firestorage_service_1 = require("../firestorage/firestorage.service");
var userAction_service_1 = require("../userAction/userAction.service");
var paidBanner_service_1 = require("./paidBanner.service");
var paidBanner_controller_1 = require("./paidBanner.controller");
var PaidBannerModule = /** @class */ (function () {
    function PaidBannerModule() {
    }
    PaidBannerModule = __decorate([
        (0, common_1.Module)({
            controllers: [paidBanner_controller_1.PaidBannerController],
            imports: [passport_1.PassportModule, shared_module_1.SharedModule],
            providers: [paidBanner_service_1.PaidBannerService, firestorage_service_1.FirestorageService, userAction_service_1.UserActionService]
        })
    ], PaidBannerModule);
    return PaidBannerModule;
}());
exports.PaidBannerModule = PaidBannerModule;
