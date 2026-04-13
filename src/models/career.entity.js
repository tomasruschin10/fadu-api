"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Career = void 0;
var typeorm_1 = require("typeorm");
var image_entity_1 = require("./image.entity");
var event_entity_1 = require("./event.entity");
var thread_entity_1 = require("./thread.entity");
var faculty_entity_1 = require("./faculty.entity");
var Career = /** @class */ (function () {
    function Career() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Career.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Career.prototype, "name");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Career.prototype, "description_url");
    __decorate([
        (0, typeorm_1.Column)()
    ], Career.prototype, "image_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], Career.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.Column)({ type: 'json', nullable: true })
    ], Career.prototype, "limits");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Career.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Career.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return image_entity_1.Image; }, function (image) { return image.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'image_id',
            referencedColumnName: 'id'
        })
    ], Career.prototype, "image");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.careers; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], Career.prototype, "faculty");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return event_entity_1.Event; }, function (event) { return event.career; })
    ], Career.prototype, "events");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return thread_entity_1.Thread; }, function (thread) { return thread.career; })
    ], Career.prototype, "threads");
    Career = __decorate([
        (0, typeorm_1.Entity)({ name: 'careers' })
    ], Career);
    return Career;
}());
exports.Career = Career;
