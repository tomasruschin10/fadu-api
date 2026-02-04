"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.advertisementDto = exports.advertisementUpdateDto = exports.advertisementCreateDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_transformer_1 = require("class-transformer");
var class_validator_1 = require("class-validator");
var advertisementCreateDto = /** @class */ (function () {
    function advertisementCreateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], advertisementCreateDto.prototype, "image");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsString)()
    ], advertisementCreateDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], advertisementCreateDto.prototype, "key");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)()
    ], advertisementCreateDto.prototype, "career_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)()
    ], advertisementCreateDto.prototype, "partner_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsDateString)(),
        (0, class_validator_1.IsNotEmpty)()
    ], advertisementCreateDto.prototype, "date_start");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsDateString)(),
        (0, class_validator_1.IsNotEmpty)()
    ], advertisementCreateDto.prototype, "date_end");
    return advertisementCreateDto;
}());
exports.advertisementCreateDto = advertisementCreateDto;
var advertisementUpdateDto = /** @class */ (function () {
    function advertisementUpdateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], advertisementUpdateDto.prototype, "image");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], advertisementUpdateDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], advertisementUpdateDto.prototype, "key");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], advertisementUpdateDto.prototype, "career_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], advertisementUpdateDto.prototype, "partner_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], advertisementUpdateDto.prototype, "date_start");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], advertisementUpdateDto.prototype, "date_end");
    return advertisementUpdateDto;
}());
exports.advertisementUpdateDto = advertisementUpdateDto;
var advertisementDto = /** @class */ (function () {
    function advertisementDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], advertisementDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], advertisementDto.prototype, "image_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], advertisementDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], advertisementDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], advertisementDto.prototype, "key");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], advertisementDto.prototype, "partner_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], advertisementDto.prototype, "date_start");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], advertisementDto.prototype, "date_end");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], advertisementDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], advertisementDto.prototype, "updated_at");
    return advertisementDto;
}());
exports.advertisementDto = advertisementDto;
