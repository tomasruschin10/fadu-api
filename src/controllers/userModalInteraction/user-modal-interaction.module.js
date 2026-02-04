"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.UserModalInteractionModule = void 0;
var common_1 = require("@nestjs/common");
var user_modal_interaction_controller_1 = require("./user-modal-interaction.controller");
var user_modal_interaction_service_1 = require("./user-modal-interaction.service");
var shared_module_1 = require("../../modules/shared/shared.module");
var passport_1 = require("@nestjs/passport");
var UserModalInteractionModule = /** @class */ (function () {
    function UserModalInteractionModule() {
    }
    UserModalInteractionModule = __decorate([
        (0, common_1.Module)({
            imports: [passport_1.PassportModule, shared_module_1.SharedModule],
            controllers: [user_modal_interaction_controller_1.UserModalInteractionController],
            providers: [user_modal_interaction_service_1.UserModalInteractionService]
        })
    ], UserModalInteractionModule);
    return UserModalInteractionModule;
}());
exports.UserModalInteractionModule = UserModalInteractionModule;
