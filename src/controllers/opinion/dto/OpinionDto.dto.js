"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.OpinionDto = exports.opinionUpdateDto = exports.opinionCreateDto = void 0;
var class_transformer_1 = require("class-transformer");
var SubjectDto_dto_1 = require("@/controllers/subject/dto/SubjectDto.dto");
var UserDto_dto_1 = require("@/controllers/user/dto/UserDto.dto");
var swagger_1 = require("@nestjs/swagger");
var class_validator_1 = require("class-validator");
var opinionCreateDto = /** @class */ (function () {
    function opinionCreateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsString)()
    ], opinionCreateDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionCreateDto.prototype, "anonymous");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsString)()
    ], opinionCreateDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsString)()
    ], opinionCreateDto.prototype, "currentSchoolYear");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)()
    ], opinionCreateDto.prototype, "subject_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsArray)()
    ], opinionCreateDto.prototype, "tags");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsString)()
    ], opinionCreateDto.prototype, "professor");
    return opinionCreateDto;
}());
exports.opinionCreateDto = opinionCreateDto;
var opinionUpdateDto = /** @class */ (function () {
    function opinionUpdateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionUpdateDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionUpdateDto.prototype, "anonymous");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionUpdateDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionUpdateDto.prototype, "currentSchoolYear");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionUpdateDto.prototype, "subject_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionUpdateDto.prototype, "tags");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], opinionUpdateDto.prototype, "professor");
    return opinionUpdateDto;
}());
exports.opinionUpdateDto = opinionUpdateDto;
var OpinionDto = /** @class */ (function () {
    function OpinionDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Whether the opinion is new (created in the last 7 days)' }),
        (0, class_transformer_1.Expose)()
    ], OpinionDto.prototype, "isNew");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Unique identifier of the opinion' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsNumber)()
    ], OpinionDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Title of the opinion' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsString)()
    ], OpinionDto.prototype, "title");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Whether the opinion is anonymous or not' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsBoolean)(),
        (0, class_transformer_1.Transform)(function (_a) {
            var value = _a.value;
            return Boolean(value);
        })
    ], OpinionDto.prototype, "anonymous");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Detailed description of the opinion' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsString)()
    ], OpinionDto.prototype, "description");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Current school year' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsString)(),
        (0, class_validator_1.IsOptional)()
    ], OpinionDto.prototype, "currentSchoolYear");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'ID of the student who wrote the opinion' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsNumber)()
    ], OpinionDto.prototype, "student_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'ID of the subject the opinion is about' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsNumber)()
    ], OpinionDto.prototype, "subject_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Name of the professor' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsString)()
    ], OpinionDto.prototype, "professor");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Date when the opinion was created' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsDate)(),
        (0, class_transformer_1.Transform)(function (_a) {
            var value = _a.value;
            return new Date(value);
        })
    ], OpinionDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Date when the opinion was last updated' }),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsDate)(),
        (0, class_transformer_1.Transform)(function (_a) {
            var value = _a.value;
            return new Date(value);
        })
    ], OpinionDto.prototype, "updated_at");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], OpinionDto.prototype, "opinionTags");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return SubjectDto_dto_1.SubjectResponseDto; })
    ], OpinionDto.prototype, "subject");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return UserDto_dto_1.userDto; })
    ], OpinionDto.prototype, "student");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)(),
        (0, class_validator_1.IsNumber)()
    ], OpinionDto.prototype, "answersCount");
    return OpinionDto;
}());
exports.OpinionDto = OpinionDto;
