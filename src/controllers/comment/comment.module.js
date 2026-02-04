"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.CommentsModule = void 0;
var common_1 = require("@nestjs/common");
var shared_module_1 = require("../../modules/shared/shared.module");
var passport_1 = require("@nestjs/passport");
var comment_controller_1 = require("./comment.controller");
var comment_service_1 = require("./comment.service");
var userAction_service_1 = require("../userAction/userAction.service");
var CommentsModule = /** @class */ (function () {
    function CommentsModule() {
    }
    CommentsModule = __decorate([
        (0, common_1.Module)({
            controllers: [comment_controller_1.CommentController],
            imports: [passport_1.PassportModule, shared_module_1.SharedModule],
            providers: [comment_service_1.CommentService, userAction_service_1.UserActionService]
        })
    ], CommentsModule);
    return CommentsModule;
}());
exports.CommentsModule = CommentsModule;
