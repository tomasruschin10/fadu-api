"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.subjectCategoryDto = exports.subjectCategoryUpdateDto = exports.CreateSubjectCategoryDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_validator_1 = require("class-validator");
var CreateSubjectCategoryDto = /** @class */ (function () {
    function CreateSubjectCategoryDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The name of the subject category' }),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsString)()
    ], CreateSubjectCategoryDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The ID of the career associated with this category' }),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsNumber)()
    ], CreateSubjectCategoryDto.prototype, "career_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The ID of the faculty associated with this category' }),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsNumber)()
    ], CreateSubjectCategoryDto.prototype, "faculty_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The description of the subject category' }),
        (0, class_validator_1.IsString)()
    ], CreateSubjectCategoryDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The year of the subject category' }),
        (0, class_validator_1.IsNumber)()
    ], CreateSubjectCategoryDto.prototype, "year");
    return CreateSubjectCategoryDto;
}());
exports.CreateSubjectCategoryDto = CreateSubjectCategoryDto;
var subjectCategoryUpdateDto = /** @class */ (function () {
    function subjectCategoryUpdateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsString)()
    ], subjectCategoryUpdateDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], subjectCategoryUpdateDto.prototype, "career_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsNumber)()
    ], subjectCategoryUpdateDto.prototype, "faculty_id");
    return subjectCategoryUpdateDto;
}());
exports.subjectCategoryUpdateDto = subjectCategoryUpdateDto;
var subjectCategoryDto = /** @class */ (function () {
    function subjectCategoryDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], subjectCategoryDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], subjectCategoryDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], subjectCategoryDto.prototype, "career_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], subjectCategoryDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], subjectCategoryDto.prototype, "updated_at");
    return subjectCategoryDto;
}());
exports.subjectCategoryDto = subjectCategoryDto;
