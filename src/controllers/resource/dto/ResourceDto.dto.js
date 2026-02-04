"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.resourceDto = exports.resourceUpdateDto = exports.resourceCreateDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_validator_1 = require("class-validator");
var resourceCreateDto = /** @class */ (function () {
    function resourceCreateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsString)()
    ], resourceCreateDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)()
    ], resourceCreateDto.prototype, "user_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)()
    ], resourceCreateDto.prototype, "subject_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)()
    ], resourceCreateDto.prototype, "resource_category_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceCreateDto.prototype, "image");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceCreateDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceCreateDto.prototype, "html");
    return resourceCreateDto;
}());
exports.resourceCreateDto = resourceCreateDto;
var resourceUpdateDto = /** @class */ (function () {
    function resourceUpdateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceUpdateDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceUpdateDto.prototype, "user_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceUpdateDto.prototype, "subject_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceUpdateDto.prototype, "resource_category_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceUpdateDto.prototype, "image");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceUpdateDto.prototype, "active");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceUpdateDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceUpdateDto.prototype, "html");
    return resourceUpdateDto;
}());
exports.resourceUpdateDto = resourceUpdateDto;
var resourceDto = /** @class */ (function () {
    function resourceDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceDto.prototype, "user_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceDto.prototype, "subject_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceDto.prototype, "resource_category_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceDto.prototype, "image_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceDto.prototype, "html");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], resourceDto.prototype, "updated_at");
    return resourceDto;
}());
exports.resourceDto = resourceDto;
