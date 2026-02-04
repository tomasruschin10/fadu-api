"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.lostObjectDto = exports.lostObjectUpdateDto = exports.lostObjectCreateDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_validator_1 = require("class-validator");
var lostObjectCreateDto = /** @class */ (function () {
    function lostObjectCreateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], lostObjectCreateDto.prototype, "user_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsString)()
    ], lostObjectCreateDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsString)()
    ], lostObjectCreateDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], lostObjectCreateDto.prototype, "image");
    return lostObjectCreateDto;
}());
exports.lostObjectCreateDto = lostObjectCreateDto;
var lostObjectUpdateDto = /** @class */ (function () {
    function lostObjectUpdateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], lostObjectUpdateDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], lostObjectUpdateDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], lostObjectUpdateDto.prototype, "image");
    return lostObjectUpdateDto;
}());
exports.lostObjectUpdateDto = lostObjectUpdateDto;
var lostObjectDto = /** @class */ (function () {
    function lostObjectDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], lostObjectDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], lostObjectDto.prototype, "user_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], lostObjectDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], lostObjectDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], lostObjectDto.prototype, "image");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], lostObjectDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], lostObjectDto.prototype, "updated_at");
    return lostObjectDto;
}());
exports.lostObjectDto = lostObjectDto;
