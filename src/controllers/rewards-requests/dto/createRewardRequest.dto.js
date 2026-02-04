"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.rewardRequestUpdateDto = exports.createDto = exports.rewardRequestCreateDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_validator_1 = require("class-validator");
var status_enum_1 = require("../enum/status.enum");
var rewardRequestCreateDto = /** @class */ (function () {
    function rewardRequestCreateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsNumber)()
    ], rewardRequestCreateDto.prototype, "reward_id");
    return rewardRequestCreateDto;
}());
exports.rewardRequestCreateDto = rewardRequestCreateDto;
var createDto = /** @class */ (function () {
    function createDto() {
    }
    return createDto;
}());
exports.createDto = createDto;
var rewardRequestUpdateDto = /** @class */ (function () {
    function rewardRequestUpdateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ "enum": status_enum_1.RewardsRequestStatus }),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsEnum)(status_enum_1.RewardsRequestStatus)
    ], rewardRequestUpdateDto.prototype, "status");
    return rewardRequestUpdateDto;
}());
exports.rewardRequestUpdateDto = rewardRequestUpdateDto;
