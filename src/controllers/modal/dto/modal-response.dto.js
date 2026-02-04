"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ModalDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_transformer_1 = require("class-transformer");
var image_response_dto_1 = require("../../image/dto/image-response.dto");
var ModalDto = /** @class */ (function () {
    function ModalDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], ModalDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], ModalDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], ModalDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Expose)()
    ], ModalDto.prototype, "link");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Expose)()
    ], ModalDto.prototype, "icon_type");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], ModalDto.prototype, "is_active");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Expose)()
    ], ModalDto.prototype, "career_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false })
    ], ModalDto.prototype, "date_start");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false })
    ], ModalDto.prototype, "date_end");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], ModalDto.prototype, "display_frequency");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], ModalDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], ModalDto.prototype, "updated_at");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Type)(function () { return image_response_dto_1.ImageResponseDto; }),
        (0, class_transformer_1.Expose)()
    ], ModalDto.prototype, "image");
    return ModalDto;
}());
exports.ModalDto = ModalDto;
