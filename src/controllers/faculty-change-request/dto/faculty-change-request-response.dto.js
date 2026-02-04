"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.FacultyChangeRequestResponseDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_transformer_1 = require("class-transformer");
var status_enum_1 = require("../enum/status.enum");
var UserDto_dto_1 = require("@/controllers/user/dto/UserDto.dto");
var faculty_response_dto_1 = require("@/controllers/faculty/dto/faculty-response.dto");
var FacultyChangeRequestResponseDto = /** @class */ (function () {
    function FacultyChangeRequestResponseDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ example: 1 }),
        (0, class_transformer_1.Expose)()
    ], FacultyChangeRequestResponseDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)({
            "enum": status_enum_1.FacultyChangeRequestStatus,
            example: status_enum_1.FacultyChangeRequestStatus.PENDING
        }),
        (0, class_transformer_1.Expose)()
    ], FacultyChangeRequestResponseDto.prototype, "status");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: UserDto_dto_1.userDto }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return UserDto_dto_1.userDto; })
    ], FacultyChangeRequestResponseDto.prototype, "user");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: faculty_response_dto_1.FacultyResponseDto }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return faculty_response_dto_1.FacultyResponseDto; })
    ], FacultyChangeRequestResponseDto.prototype, "currentFaculty");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: faculty_response_dto_1.FacultyResponseDto }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return faculty_response_dto_1.FacultyResponseDto; })
    ], FacultyChangeRequestResponseDto.prototype, "requestedFaculty");
    __decorate([
        (0, swagger_1.ApiProperty)({ example: 'I want to change to Engineering faculty' }),
        (0, class_transformer_1.Expose)()
    ], FacultyChangeRequestResponseDto.prototype, "reason");
    __decorate([
        (0, swagger_1.ApiProperty)({ example: '2024-01-15T10:30:00Z' }),
        (0, class_transformer_1.Expose)()
    ], FacultyChangeRequestResponseDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)({ example: '2024-01-15T10:30:00Z' }),
        (0, class_transformer_1.Expose)()
    ], FacultyChangeRequestResponseDto.prototype, "updated_at");
    return FacultyChangeRequestResponseDto;
}());
exports.FacultyChangeRequestResponseDto = FacultyChangeRequestResponseDto;
