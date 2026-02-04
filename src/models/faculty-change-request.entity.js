"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.FacultyChangeRequest = void 0;
var typeorm_1 = require("typeorm");
var user_entity_1 = require("./user.entity");
var faculty_entity_1 = require("./faculty.entity");
var status_enum_1 = require("@/controllers/faculty-change-request/enum/status.enum");
var FacultyChangeRequest = /** @class */ (function () {
    function FacultyChangeRequest() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], FacultyChangeRequest.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)({ type: 'int' })
    ], FacultyChangeRequest.prototype, "user_id");
    __decorate([
        (0, typeorm_1.Column)({ type: 'int' })
    ], FacultyChangeRequest.prototype, "current_faculty_id");
    __decorate([
        (0, typeorm_1.Column)({ type: 'int' })
    ], FacultyChangeRequest.prototype, "requested_faculty_id");
    __decorate([
        (0, typeorm_1.Column)({
            type: 'enum',
            "enum": status_enum_1.FacultyChangeRequestStatus,
            "default": status_enum_1.FacultyChangeRequestStatus.PENDING
        })
    ], FacultyChangeRequest.prototype, "status");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.id; }, {
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE'
        }),
        (0, typeorm_1.JoinColumn)({
            name: 'user_id',
            referencedColumnName: 'id'
        })
    ], FacultyChangeRequest.prototype, "user");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.id; }, {
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE'
        }),
        (0, typeorm_1.JoinColumn)({
            name: 'current_faculty_id',
            referencedColumnName: 'id'
        })
    ], FacultyChangeRequest.prototype, "currentFaculty");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.id; }, {
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE'
        }),
        (0, typeorm_1.JoinColumn)({
            name: 'requested_faculty_id',
            referencedColumnName: 'id'
        })
    ], FacultyChangeRequest.prototype, "requestedFaculty");
    __decorate([
        (0, typeorm_1.Column)({ type: 'text', nullable: true })
    ], FacultyChangeRequest.prototype, "reason");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' })
    ], FacultyChangeRequest.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp', nullable: true })
    ], FacultyChangeRequest.prototype, "updated_at");
    FacultyChangeRequest = __decorate([
        (0, typeorm_1.Entity)({ name: 'faculty_change_requests' })
    ], FacultyChangeRequest);
    return FacultyChangeRequest;
}());
exports.FacultyChangeRequest = FacultyChangeRequest;
