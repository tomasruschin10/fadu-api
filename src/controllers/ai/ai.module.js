"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AiModule = void 0;
var common_1 = require("@nestjs/common");
var passport_1 = require("@nestjs/passport");
var ai_controller_1 = require("./ai.controller");
var ai_service_1 = require("./ai.service");
var shared_module_1 = require("src/modules/shared/shared.module");
var AiModule = /** @class */ (function () {
    function AiModule() {
    }
    AiModule = __decorate([
        (0, common_1.Module)({
            controllers: [ai_controller_1.AiController],
            imports: [passport_1.PassportModule, shared_module_1.SharedModule],
            providers: [ai_service_1.AiService]
        })
    ], AiModule);
    return AiModule;
}());
exports.AiModule = AiModule;
