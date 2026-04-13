"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.SubjectResponseDto = exports.CreateSubjectsPayloadDto = exports.UpdateSubjectDto = exports.CreateSubjectDto = exports.SubjectParentPartialDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_validator_1 = require("class-validator");
var class_transformer_1 = require("class-transformer");
var subjectCategory_entity_1 = require("../../../models/subjectCategory.entity");
var userSubject_entity_1 = require("../../../models/userSubject.entity");
var subjectParent_entity_1 = require("../../../models/subjectParent.entity");
var faculty_entity_1 = require("../../../models/faculty.entity");
var SubjectParentPartialDto = /** @class */ (function () {
    function SubjectParentPartialDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The ID of the parent subject' }),
        (0, class_validator_1.IsNumber)()
    ], SubjectParentPartialDto.prototype, "subject_parent_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The IDs of correlatives subjects' }),
        (0, class_validator_1.IsArray)(),
        (0, class_validator_1.ValidateNested)({ each: true }),
        (0, class_transformer_1.Type)(function () { return Number; })
    ], SubjectParentPartialDto.prototype, "orCorrelative");
    return SubjectParentPartialDto;
}());
exports.SubjectParentPartialDto = SubjectParentPartialDto;
var CreateSubjectDto = /** @class */ (function () {
    function CreateSubjectDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The name of the subject' }),
        (0, class_validator_1.IsString)()
    ], CreateSubjectDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The ID of the subject category' }),
        (0, class_validator_1.IsNumber)()
    ], CreateSubjectDto.prototype, "subject_category_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The ID of the faculty' }),
        (0, class_validator_1.IsNumber)()
    ], CreateSubjectDto.prototype, "faculty_id");
    __decorate([
        (0, swagger_1.ApiProperty)({
            description: 'The chairs of the subject',
            required: false,
            type: [String]
        }),
        (0, class_validator_1.IsArray)(),
        (0, class_validator_1.IsString)({ each: true })
    ], CreateSubjectDto.prototype, "chairs");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Additional information about the subject' }),
        (0, class_validator_1.IsString)()
    ], CreateSubjectDto.prototype, "info");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The label of the subject' }),
        (0, class_validator_1.IsString)()
    ], CreateSubjectDto.prototype, "label");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Whether the subject is selective', required: false }),
        (0, class_validator_1.IsBoolean)()
    ], CreateSubjectDto.prototype, "selective");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The URL related to the subject' }),
        (0, class_validator_1.IsString)()
    ], CreateSubjectDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)({
            description: 'The selective subjects',
            type: [String]
        }),
        (0, class_validator_1.IsArray)(),
        (0, class_validator_1.IsString)({ each: true })
    ], CreateSubjectDto.prototype, "selectiveSubjects");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Credit points of the subject', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsNumber)()
    ], CreateSubjectDto.prototype, "points");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Department the subject belongs to', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)()
    ], CreateSubjectDto.prototype, "department");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The parent subjects', required: false, type: [SubjectParentPartialDto] }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsArray)(),
        (0, class_validator_1.ValidateNested)({ each: true }),
        (0, class_transformer_1.Type)(function () { return SubjectParentPartialDto; })
    ], CreateSubjectDto.prototype, "subjectParent");
    return CreateSubjectDto;
}());
exports.CreateSubjectDto = CreateSubjectDto;
var UpdateSubjectDto = /** @class */ (function () {
    function UpdateSubjectDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The name of the subject', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)()
    ], UpdateSubjectDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The ID of the subject category', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsNumber)()
    ], UpdateSubjectDto.prototype, "subject_category_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The ID of the faculty', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsNumber)()
    ], UpdateSubjectDto.prototype, "faculty_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The chairs of the subject', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)()
    ], UpdateSubjectDto.prototype, "chairs");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Additional information about the subject', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)()
    ], UpdateSubjectDto.prototype, "info");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The label of the subject', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)()
    ], UpdateSubjectDto.prototype, "label");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Whether the subject is selective', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsBoolean)()
    ], UpdateSubjectDto.prototype, "selective");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The URL related to the subject', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)()
    ], UpdateSubjectDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The selective subjects', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)()
    ], UpdateSubjectDto.prototype, "selectiveSubjects");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Credit points of the subject', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsNumber)()
    ], UpdateSubjectDto.prototype, "points");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Department the subject belongs to', required: false }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)()
    ], UpdateSubjectDto.prototype, "department");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'The parent subjects', required: false, type: [SubjectParentPartialDto] }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsArray)(),
        (0, class_validator_1.ValidateNested)({ each: true }),
        (0, class_transformer_1.Type)(function () { return SubjectParentPartialDto; })
    ], UpdateSubjectDto.prototype, "subjectParent");
    return UpdateSubjectDto;
}());
exports.UpdateSubjectDto = UpdateSubjectDto;
var CreateSubjectsPayloadDto = /** @class */ (function () {
    function CreateSubjectsPayloadDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({
            description: 'Array of subjects to create',
            type: [CreateSubjectDto],
            isArray: true
        }),
        (0, class_validator_1.IsArray)(),
        (0, class_validator_1.ValidateNested)({ each: true }),
        (0, class_transformer_1.Type)(function () { return CreateSubjectDto; })
    ], CreateSubjectsPayloadDto.prototype, "data");
    return CreateSubjectsPayloadDto;
}());
exports.CreateSubjectsPayloadDto = CreateSubjectsPayloadDto;
var SubjectResponseDto = /** @class */ (function () {
    function SubjectResponseDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "label");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "info");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "prefix");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "selective");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: [String], required: false }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "selectiveSubjects");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: [String], required: false }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "chairs");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "conditions");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "points");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "department");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "url");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "subject_category_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "faculty_id");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)({ required: false }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "updated_at");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: function () { return subjectCategory_entity_1.SubjectCategory; } }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "subjectCategory");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: function () { return [userSubject_entity_1.UserSubject]; } }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "userSubject");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: function () { return [subjectParent_entity_1.SubjectParent]; } }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "subjectParent");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: function () { return faculty_entity_1.Faculty; } }),
        (0, class_transformer_1.Expose)()
    ], SubjectResponseDto.prototype, "faculty");
    return SubjectResponseDto;
}());
exports.SubjectResponseDto = SubjectResponseDto;
