"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AuthModule = void 0;
var common_1 = require("@nestjs/common");
var auth_service_1 = require("./auth.service");
var passport_1 = require("@nestjs/passport");
var local_strategy_1 = require("./local.strategy");
var auth_controller_1 = require("./auth.controller");
var jwt_1 = require("@nestjs/jwt");
var config = require("config");
var jwt_strategy_1 = require("./jwt.strategy");
var shared_module_1 = require("../../modules/shared/shared.module");
var firestorage_service_1 = require("../firestorage/firestorage.service");
var mail_password_1 = require("../../utils/html/mail_password");
var mail_password_code_1 = require("../../utils/html/mail_password_code");
var email_service_1 = require("../email/email.service");
var userAction_service_1 = require("../userAction/userAction.service");
var user_interactions_service_1 = require("../userInteractions/user-interactions.service");
var AuthModule = /** @class */ (function () {
    function AuthModule() {
    }
    AuthModule = __decorate([
        (0, common_1.Module)({
            controllers: [auth_controller_1.AuthController],
            imports: [passport_1.PassportModule,
                jwt_1.JwtModule.register({
                    secret: config.get("keys.jwtKey"),
                    signOptions: { expiresIn: config.get("globals.expJWT") }
                }), shared_module_1.SharedModule],
            providers: [auth_service_1.AuthService, local_strategy_1.LocalStrategy, jwt_strategy_1.JwtStrategy, firestorage_service_1.FirestorageService, mail_password_1.MailPasswordHtml, mail_password_code_1.MailPasswordCodeHtml, email_service_1.EmailService, userAction_service_1.UserActionService, user_interactions_service_1.UserInteractionService],
            exports: [jwt_strategy_1.JwtStrategy]
        })
    ], AuthModule);
    return AuthModule;
}());
exports.AuthModule = AuthModule;
