"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.opinionAnswerDto = exports.opinionAnswerUpdateDto = exports.opinionAnswerCreateDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_validator_1 = require("class-validator");
var opinionAnswerCreateDto = /** @class */ (function () {
    function opinionAnswerCreateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsString)()
    ], opinionAnswerCreateDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)()
    ], opinionAnswerCreateDto.prototype, "opinion_id");
    return opinionAnswerCreateDto;
}());
exports.opinionAnswerCreateDto = opinionAnswerCreateDto;
var opinionAnswerUpdateDto = /** @class */ (function () {
    function opinionAnswerUpdateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionAnswerUpdateDto.prototype, "description");
    return opinionAnswerUpdateDto;
}());
exports.opinionAnswerUpdateDto = opinionAnswerUpdateDto;
var opinionAnswerDto = /** @class */ (function () {
    function opinionAnswerDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionAnswerDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionAnswerDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionAnswerDto.prototype, "student_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionAnswerDto.prototype, "opinion_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionAnswerDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionAnswerDto.prototype, "updated_at");
    return opinionAnswerDto;
}());
exports.opinionAnswerDto = opinionAnswerDto;
