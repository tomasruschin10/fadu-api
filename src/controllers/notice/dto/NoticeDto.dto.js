"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.noticeDto = exports.noticeUpdateDto = exports.noticeCreateDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_transformer_1 = require("class-transformer");
var class_validator_1 = require("class-validator");
var noticeCreateDto = /** @class */ (function () {
    function noticeCreateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsString)()
    ], noticeCreateDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], noticeCreateDto.prototype, "image");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsDateString)()
    ], noticeCreateDto.prototype, "date_start");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsDateString)()
    ], noticeCreateDto.prototype, "date_end");
    return noticeCreateDto;
}());
exports.noticeCreateDto = noticeCreateDto;
var noticeUpdateDto = /** @class */ (function () {
    function noticeUpdateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], noticeUpdateDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], noticeUpdateDto.prototype, "image");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], noticeUpdateDto.prototype, "date_start");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], noticeUpdateDto.prototype, "date_end");
    return noticeUpdateDto;
}());
exports.noticeUpdateDto = noticeUpdateDto;
var noticeDto = /** @class */ (function () {
    function noticeDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], noticeDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], noticeDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], noticeDto.prototype, "image");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], noticeDto.prototype, "date_start");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], noticeDto.prototype, "date_end");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], noticeDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], noticeDto.prototype, "updated_at");
    return noticeDto;
}());
exports.noticeDto = noticeDto;
