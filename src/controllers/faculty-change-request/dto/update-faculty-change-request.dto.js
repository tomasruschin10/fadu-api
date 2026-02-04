"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.UpdateFacultyChangeRequestDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_validator_1 = require("class-validator");
var status_enum_1 = require("../enum/status.enum");
var UpdateFacultyChangeRequestDto = /** @class */ (function () {
    function UpdateFacultyChangeRequestDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({
            description: 'Status of the faculty change request',
            "enum": status_enum_1.FacultyChangeRequestStatus,
            required: false
        }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsEnum)(status_enum_1.FacultyChangeRequestStatus)
    ], UpdateFacultyChangeRequestDto.prototype, "status");
    __decorate([
        (0, swagger_1.ApiProperty)({
            description: 'Reason for the faculty change request',
            example: 'I want to change to Engineering faculty',
            required: false
        }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)(),
        (0, class_validator_1.MaxLength)(500)
    ], UpdateFacultyChangeRequestDto.prototype, "reason");
    return UpdateFacultyChangeRequestDto;
}());
exports.UpdateFacultyChangeRequestDto = UpdateFacultyChangeRequestDto;
