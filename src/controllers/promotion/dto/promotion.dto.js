"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ResponsePromotionDto = exports.UpdatePromotionDto = exports.CreatePromotionDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_validator_1 = require("class-validator");
var class_transformer_1 = require("class-transformer");
var image_response_dto_1 = require("../../image/dto/image-response.dto");
var CreatePromotionDto = /** @class */ (function () {
    function CreatePromotionDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The title of the promotion' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsString)()
    ], CreatePromotionDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The description of the promotion' }),
        (0, class_validator_1.IsString)()
    ], CreatePromotionDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The discount percentage of the promotion' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsNumber)(),
        (0, class_transformer_1.Type)(function () { return Number; }),
        (0, class_validator_1.Min)(0),
        (0, class_validator_1.Max)(100)
    ], CreatePromotionDto.prototype, "discount_percentage");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The coupon code for the promotion', required: false }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)()
    ], CreatePromotionDto.prototype, "coupon_code");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The date until which the promotion is featured', required: false }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsDate)(),
        (0, class_transformer_1.Type)(function () { return Date; })
    ], CreatePromotionDto.prototype, "featured_until");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The start date of the promotion' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsDate)(),
        (0, class_transformer_1.Type)(function () { return Date; })
    ], CreatePromotionDto.prototype, "start_date");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The end date of the promotion' }),
        (0, class_validator_1.IsDate)(),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return Date; })
    ], CreatePromotionDto.prototype, "end_date");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The URL associated with the promotion', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsUrl)()
    ], CreatePromotionDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The name of the business offering the promotion' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsString)()
    ], CreatePromotionDto.prototype, "business_name");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The ID of the associated image', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsNumber)()
    ], CreatePromotionDto.prototype, "image_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The order of the promotion', "default": 0 }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsNumber)()
    ], CreatePromotionDto.prototype, "order");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The terms and conditions of the promotion', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsString)()
    ], CreatePromotionDto.prototype, "terms_conditions");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Whether the promotion is featured', "default": false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Transform)(function (_a) {
            var value = _a.value;
            var valueAsNumber = parseInt(value);
            return valueAsNumber === 1;
        }),
        (0, class_validator_1.IsBoolean)()
    ], CreatePromotionDto.prototype, "is_featured");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The ID of the faculty associated with the promotion', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return Number; }),
        (0, class_validator_1.IsNumber)()
    ], CreatePromotionDto.prototype, "faculty_id");
    return CreatePromotionDto;
}());
exports.CreatePromotionDto = CreatePromotionDto;
var UpdatePromotionDto = /** @class */ (function () {
    function UpdatePromotionDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The title of the promotion', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)(),
        (0, class_transformer_1.Expose)()
    ], UpdatePromotionDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The description of the promotion', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsString)()
    ], UpdatePromotionDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The discount percentage of the promotion', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsNumber)(),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return Number; }),
        (0, class_validator_1.Min)(0),
        (0, class_validator_1.Max)(100)
    ], UpdatePromotionDto.prototype, "discount_percentage");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The coupon code for the promotion', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsString)()
    ], UpdatePromotionDto.prototype, "coupon_code");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The date until which the promotion is featured', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsDate)(),
        (0, class_transformer_1.Type)(function () { return Date; })
    ], UpdatePromotionDto.prototype, "featured_until");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The start date of the promotion', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsDate)(),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return Date; })
    ], UpdatePromotionDto.prototype, "start_date");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The end date of the promotion', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsDate)(),
        (0, class_transformer_1.Type)(function () { return Date; })
    ], UpdatePromotionDto.prototype, "end_date");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The URL associated with the promotion', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsUrl)()
    ], UpdatePromotionDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The name of the business offering the promotion', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsString)()
    ], UpdatePromotionDto.prototype, "business_name");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The ID of the associated image', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return Number; }),
        (0, class_validator_1.IsNumber)()
    ], UpdatePromotionDto.prototype, "image_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The order of the promotion', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsNumber)()
    ], UpdatePromotionDto.prototype, "order");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The terms and conditions of the promotion', required: false }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)()
    ], UpdatePromotionDto.prototype, "terms_conditions");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Whether the promotion is featured', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Transform)(function (_a) {
            var value = _a.value;
            var valueAsNumber = parseInt(value);
            return valueAsNumber === 1;
        }),
        (0, class_validator_1.IsBoolean)()
    ], UpdatePromotionDto.prototype, "is_featured");
    return UpdatePromotionDto;
}());
exports.UpdatePromotionDto = UpdatePromotionDto;
var ResponsePromotionDto = /** @class */ (function () {
    function ResponsePromotionDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The unique identifier of the promotion' }),
        (0, class_transformer_1.Expose)()
    ], ResponsePromotionDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The title of the promotion' }),
        (0, class_transformer_1.Expose)()
    ], ResponsePromotionDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The description of the promotion' }),
        (0, class_transformer_1.Expose)()
    ], ResponsePromotionDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The discount percentage of the promotion' }),
        (0, class_transformer_1.Expose)()
    ], ResponsePromotionDto.prototype, "discount_percentage");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The coupon code for the promotion' }),
        (0, class_transformer_1.Expose)()
    ], ResponsePromotionDto.prototype, "coupon_code");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The date until which the promotion is featured' }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return Date; })
    ], ResponsePromotionDto.prototype, "featured_until");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The start date of the promotion' }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return Date; })
    ], ResponsePromotionDto.prototype, "start_date");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The end date of the promotion' }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return Date; })
    ], ResponsePromotionDto.prototype, "end_date");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The URL associated with the promotion' }),
        (0, class_transformer_1.Expose)()
    ], ResponsePromotionDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The name of the business offering the promotion' }),
        (0, class_transformer_1.Expose)()
    ], ResponsePromotionDto.prototype, "business_name");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The ID of the associated image' }),
        (0, class_transformer_1.Expose)()
    ], ResponsePromotionDto.prototype, "image_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The order of the promotion' }),
        (0, class_transformer_1.Expose)()
    ], ResponsePromotionDto.prototype, "order");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The terms and conditions of the promotion' }),
        (0, class_transformer_1.Expose)()
    ], ResponsePromotionDto.prototype, "terms_conditions");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Whether the promotion is featured' }),
        (0, class_transformer_1.Expose)()
    ], ResponsePromotionDto.prototype, "is_featured");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The associated image' }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return image_response_dto_1.ImageResponseDto; })
    ], ResponsePromotionDto.prototype, "image");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The date when the promotion was created' }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return Date; })
    ], ResponsePromotionDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The date when the promotion was last updated' }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return Date; })
    ], ResponsePromotionDto.prototype, "updated_at");
    return ResponsePromotionDto;
}());
exports.ResponsePromotionDto = ResponsePromotionDto;
