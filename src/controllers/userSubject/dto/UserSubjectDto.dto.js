"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.userSubjectDto = exports.userSubjectUpdateDto = exports.userSubjectCreateDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_validator_1 = require("class-validator");
var userSubjectCreateDto = /** @class */ (function () {
    function userSubjectCreateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectCreateDto.prototype, "user_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectCreateDto.prototype, "subject_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], userSubjectCreateDto.prototype, "score");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsString)()
    ], userSubjectCreateDto.prototype, "chair");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectCreateDto.prototype, "requirement");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectCreateDto.prototype, "qualityOfTeachers");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectCreateDto.prototype, "practicalJobs");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectCreateDto.prototype, "cost");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], userSubjectCreateDto.prototype, "finish");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false, description: "approved | in_progress" }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)()
    ], userSubjectCreateDto.prototype, "status");
    return userSubjectCreateDto;
}());
exports.userSubjectCreateDto = userSubjectCreateDto;
var userSubjectUpdateDto = /** @class */ (function () {
    function userSubjectUpdateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], userSubjectUpdateDto.prototype, "user_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], userSubjectUpdateDto.prototype, "subject_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], userSubjectUpdateDto.prototype, "score");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsString)()
    ], userSubjectUpdateDto.prototype, "chair");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectUpdateDto.prototype, "requirement");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectUpdateDto.prototype, "qualityOfTeachers");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectUpdateDto.prototype, "practicalJobs");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectUpdateDto.prototype, "cost");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], userSubjectUpdateDto.prototype, "finish");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)()
    ], userSubjectUpdateDto.prototype, "status");
    return userSubjectUpdateDto;
}());
exports.userSubjectUpdateDto = userSubjectUpdateDto;
var userSubjectDto = /** @class */ (function () {
    function userSubjectDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], userSubjectDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], userSubjectDto.prototype, "user_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], userSubjectDto.prototype, "subject_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], userSubjectDto.prototype, "score");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsString)()
    ], userSubjectDto.prototype, "chair");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectDto.prototype, "requirement");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectDto.prototype, "qualityOfTeachers");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectDto.prototype, "practicalJobs");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNumber)()
    ], userSubjectDto.prototype, "cost");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], userSubjectDto.prototype, "finish");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false })
    ], userSubjectDto.prototype, "status");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], userSubjectDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], userSubjectDto.prototype, "updated_at");
    return userSubjectDto;
}());
exports.userSubjectDto = userSubjectDto;
