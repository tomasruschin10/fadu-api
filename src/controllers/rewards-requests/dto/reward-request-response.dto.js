"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.RewardRequestResponseDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_transformer_1 = require("class-transformer");
var reward_response_dto_1 = require("../../rewards/dto/reward-response.dto");
var UserRewardRequestResponseDto = /** @class */ (function () {
    function UserRewardRequestResponseDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], UserRewardRequestResponseDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], UserRewardRequestResponseDto.prototype, "username");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], UserRewardRequestResponseDto.prototype, "email");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], UserRewardRequestResponseDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], UserRewardRequestResponseDto.prototype, "lastname");
    return UserRewardRequestResponseDto;
}());
var RewardRequestResponseDto = /** @class */ (function () {
    function RewardRequestResponseDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], RewardRequestResponseDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], RewardRequestResponseDto.prototype, "status");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], RewardRequestResponseDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], RewardRequestResponseDto.prototype, "updated_at");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Type)(function () { return UserRewardRequestResponseDto; }),
        (0, class_transformer_1.Expose)()
    ], RewardRequestResponseDto.prototype, "user");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Type)(function () { return reward_response_dto_1.RewardResponseDto; }),
        (0, class_transformer_1.Expose)()
    ], RewardRequestResponseDto.prototype, "reward");
    return RewardRequestResponseDto;
}());
exports.RewardRequestResponseDto = RewardRequestResponseDto;
