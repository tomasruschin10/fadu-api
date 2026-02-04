"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.PaginationResponseDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_transformer_1 = require("class-transformer");
var MetaPaginationResponseDto = /** @class */ (function () {
    function MetaPaginationResponseDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], MetaPaginationResponseDto.prototype, "current_page");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], MetaPaginationResponseDto.prototype, "per_page");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], MetaPaginationResponseDto.prototype, "total_pages");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], MetaPaginationResponseDto.prototype, "total_elements");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], MetaPaginationResponseDto.prototype, "next_page");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], MetaPaginationResponseDto.prototype, "previous_page");
    return MetaPaginationResponseDto;
}());
var PaginationResponseDto = /** @class */ (function () {
    function PaginationResponseDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], PaginationResponseDto.prototype, "data");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Type)(function () { return MetaPaginationResponseDto; })
    ], PaginationResponseDto.prototype, "meta");
    return PaginationResponseDto;
}());
exports.PaginationResponseDto = PaginationResponseDto;
