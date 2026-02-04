"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.PaidBannerResponseDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_transformer_1 = require("class-transformer");
var paidBanner_enum_1 = require("@/controllers/paidBanner/paidBanner.enum");
var image_response_dto_1 = require("../../image/dto/image-response.dto");
var CareerDto_dto_1 = require("../../career/dto/CareerDto.dto");
var faculty_response_dto_1 = require("@/controllers/faculty/dto/faculty-response.dto");
var PaidBannerResponseDto = /** @class */ (function () {
    function PaidBannerResponseDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)({ "enum": paidBanner_enum_1.BannerLocation, enumName: 'BannerLocation' }),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "location");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "date_start");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "date_end");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "order");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "faculty_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "career_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "updated_at");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: function () { return image_response_dto_1.ImageResponseDto; } }),
        (0, class_transformer_1.Type)(function () { return image_response_dto_1.ImageResponseDto; }),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "image");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: function () { return faculty_response_dto_1.FacultyResponseDto; }, required: false }),
        (0, class_transformer_1.Type)(function () { return faculty_response_dto_1.FacultyResponseDto; }),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "faculty");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: function () { return CareerDto_dto_1.careerDto; }, required: false }),
        (0, class_transformer_1.Type)(function () { return CareerDto_dto_1.careerDto; }),
        (0, class_transformer_1.Expose)()
    ], PaidBannerResponseDto.prototype, "career");
    return PaidBannerResponseDto;
}());
exports.PaidBannerResponseDto = PaidBannerResponseDto;
