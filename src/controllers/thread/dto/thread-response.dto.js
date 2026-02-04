"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ThreadResponseDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_transformer_1 = require("class-transformer");
var CareerDto_dto_1 = require("../../career/dto/CareerDto.dto");
var image_response_dto_1 = require("../../image/dto/image-response.dto");
var UserDto_dto_1 = require("../../user/dto/UserDto.dto");
var ThreadResponseDto = /** @class */ (function () {
    function ThreadResponseDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], ThreadResponseDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], ThreadResponseDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
        (0, class_transformer_1.Expose)()
    ], ThreadResponseDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
        (0, class_transformer_1.Expose)()
    ], ThreadResponseDto.prototype, "moderator_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], ThreadResponseDto.prototype, "postTotal");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], ThreadResponseDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], ThreadResponseDto.prototype, "updated_at");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], ThreadResponseDto.prototype, "is_published");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return UserDto_dto_1.userDto; })
    ], ThreadResponseDto.prototype, "user");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return CareerDto_dto_1.careerDto; })
    ], ThreadResponseDto.prototype, "career");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return image_response_dto_1.ImageResponseDto; })
    ], ThreadResponseDto.prototype, "image");
    return ThreadResponseDto;
}());
exports.ThreadResponseDto = ThreadResponseDto;
