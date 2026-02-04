"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.UserActionResponseDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_transformer_1 = require("class-transformer");
var action_response_dto_1 = require("../../action/dto/action-response.dto");
var UserDto_dto_1 = require("../../user/dto/UserDto.dto");
var UserActionResponseDto = /** @class */ (function () {
    function UserActionResponseDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], UserActionResponseDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], UserActionResponseDto.prototype, "points_earned");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], UserActionResponseDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: function () { return UserDto_dto_1.userDto; } }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return UserDto_dto_1.userDto; })
    ], UserActionResponseDto.prototype, "user");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: function () { return action_response_dto_1.ActionResponseDto; } }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return action_response_dto_1.ActionResponseDto; })
    ], UserActionResponseDto.prototype, "action");
    return UserActionResponseDto;
}());
exports.UserActionResponseDto = UserActionResponseDto;
