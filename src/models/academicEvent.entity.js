"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AcademicEvent = void 0;
var typeorm_1 = require("typeorm");
var AcademicEvent = /** @class */ (function () {
    function AcademicEvent() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], AcademicEvent.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)({ type: "int" })
    ], AcademicEvent.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 255 })
    ], AcademicEvent.prototype, "title");
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 50 })
    ], AcademicEvent.prototype, "event_type");
    __decorate([
        (0, typeorm_1.Column)({ type: "date" })
    ], AcademicEvent.prototype, "start_date");
    __decorate([
        (0, typeorm_1.Column)({ type: "date", nullable: true })
    ], AcademicEvent.prototype, "end_date");
    __decorate([
        (0, typeorm_1.Column)({ type: "text", nullable: true })
    ], AcademicEvent.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 255, nullable: true })
    ], AcademicEvent.prototype, "source_url");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], AcademicEvent.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], AcademicEvent.prototype, "updated_at");
    AcademicEvent = __decorate([
        (0, typeorm_1.Entity)({ name: "academic_events" }),
        (0, typeorm_1.Index)("idx_faculty_date", ["faculty_id", "start_date"])
    ], AcademicEvent);
    return AcademicEvent;
}());
exports.AcademicEvent = AcademicEvent;
