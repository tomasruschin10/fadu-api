"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.feedbackDto = exports.feedbackUpdateDto = exports.feedbackCreateDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_validator_1 = require("class-validator");
var feedbackCreateDto = /** @class */ (function () {
    function feedbackCreateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsNumber)()
    ], feedbackCreateDto.prototype, "user_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsString)()
    ], feedbackCreateDto.prototype, "description");
    return feedbackCreateDto;
}());
exports.feedbackCreateDto = feedbackCreateDto;
var feedbackUpdateDto = /** @class */ (function () {
    function feedbackUpdateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], feedbackUpdateDto.prototype, "user_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], feedbackUpdateDto.prototype, "description");
    return feedbackUpdateDto;
}());
exports.feedbackUpdateDto = feedbackUpdateDto;
var feedbackDto = /** @class */ (function () {
    function feedbackDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], feedbackDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], feedbackDto.prototype, "user_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], feedbackDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], feedbackDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], feedbackDto.prototype, "updated_at");
    return feedbackDto;
}());
exports.feedbackDto = feedbackDto;
