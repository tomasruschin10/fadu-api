"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Event = void 0;
var typeorm_1 = require("typeorm");
var career_entity_1 = require("./career.entity");
var faculty_entity_1 = require("./faculty.entity");
var Event = /** @class */ (function () {
    function Event() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Event.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)({ type: 'varchar', length: 255 })
    ], Event.prototype, "name");
    __decorate([
        (0, typeorm_1.Column)({ type: 'datetime' })
    ], Event.prototype, "date");
    __decorate([
        (0, typeorm_1.Column)({ type: 'text' })
    ], Event.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], Event.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return career_entity_1.Career; }, function (career) { return career.events; }, { nullable: true }),
        (0, typeorm_1.JoinColumn)({ name: 'career_id' })
    ], Event.prototype, "career");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' })
    ], Event.prototype, "createdAt");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' })
    ], Event.prototype, "updatedAt");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.events; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], Event.prototype, "faculty");
    Event = __decorate([
        (0, typeorm_1.Entity)({ name: 'events' })
    ], Event);
    return Event;
}());
exports.Event = Event;
