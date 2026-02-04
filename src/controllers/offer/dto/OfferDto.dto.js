"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.offerDto = exports.offerUpdateDto = exports.offerCreateDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_transformer_1 = require("class-transformer");
var class_validator_1 = require("class-validator");
var offerCreateDto = /** @class */ (function () {
    function offerCreateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsString)()
    ], offerCreateDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerCreateDto.prototype, "point");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)()
    ], offerCreateDto.prototype, "offer_category_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)()
    ], offerCreateDto.prototype, "career_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsString)()
    ], offerCreateDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerCreateDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerCreateDto.prototype, "images");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerCreateDto.prototype, "approved");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerCreateDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerCreateDto.prototype, "company");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerCreateDto.prototype, "phone");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerCreateDto.prototype, "start_date");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerCreateDto.prototype, "end_date");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerCreateDto.prototype, "order");
    return offerCreateDto;
}());
exports.offerCreateDto = offerCreateDto;
var offerUpdateDto = /** @class */ (function () {
    function offerUpdateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerUpdateDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerUpdateDto.prototype, "point");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerUpdateDto.prototype, "offer_category_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerUpdateDto.prototype, "career_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerUpdateDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerUpdateDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerUpdateDto.prototype, "images");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerUpdateDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerUpdateDto.prototype, "company");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerUpdateDto.prototype, "phone");
    return offerUpdateDto;
}());
exports.offerUpdateDto = offerUpdateDto;
var offerDto = /** @class */ (function () {
    function offerDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], offerDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], offerDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], offerDto.prototype, "point");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerDto.prototype, "offer_category_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerDto.prototype, "partner_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], offerDto.prototype, "career_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], offerDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], offerDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerDto.prototype, "image_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], offerDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], offerDto.prototype, "updated_at");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerDto.prototype, "company");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], offerDto.prototype, "phone");
    return offerDto;
}());
exports.offerDto = offerDto;
