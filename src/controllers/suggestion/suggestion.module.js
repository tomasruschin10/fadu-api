"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.SuggestionModule = void 0;
var common_1 = require("@nestjs/common");
var suggestion_controller_1 = require("./suggestion.controller");
var passport_1 = require("@nestjs/passport");
var suggestion_service_1 = require("./suggestion.service");
var shared_module_1 = require("../../modules/shared/shared.module");
var email_service_1 = require("../email/email.service");
var SuggestionModule = /** @class */ (function () {
    function SuggestionModule() {
    }
    SuggestionModule = __decorate([
        (0, common_1.Module)({
            controllers: [suggestion_controller_1.SuggestionController],
            imports: [passport_1.PassportModule, shared_module_1.SharedModule],
            providers: [suggestion_service_1.SuggestionService, email_service_1.EmailService]
        })
    ], SuggestionModule);
    return SuggestionModule;
}());
exports.SuggestionModule = SuggestionModule;
