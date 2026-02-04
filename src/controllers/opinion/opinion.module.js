"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.OpinionModule = void 0;
var common_1 = require("@nestjs/common");
var opinion_service_1 = require("./opinion.service");
var passport_1 = require("@nestjs/passport");
var opinion_controller_1 = require("./opinion.controller");
var shared_module_1 = require("../../modules/shared/shared.module");
var firestorage_service_1 = require("../firestorage/firestorage.service");
var email_service_1 = require("../email/email.service");
var userAction_service_1 = require("../userAction/userAction.service");
var OpinionModule = /** @class */ (function () {
    function OpinionModule() {
    }
    OpinionModule = __decorate([
        (0, common_1.Module)({
            controllers: [opinion_controller_1.OpinionController],
            imports: [passport_1.PassportModule,
                shared_module_1.SharedModule],
            providers: [opinion_service_1.OpinionService, firestorage_service_1.FirestorageService, email_service_1.EmailService, userAction_service_1.UserActionService]
        })
    ], OpinionModule);
    return OpinionModule;
}());
exports.OpinionModule = OpinionModule;
