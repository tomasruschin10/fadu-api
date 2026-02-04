"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Role = void 0;
var typeorm_1 = require("typeorm");
var Role = /** @class */ (function () {
    function Role() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Role.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Role.prototype, "name");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Role.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Role.prototype, "updated_at");
    Role = __decorate([
        (0, typeorm_1.Entity)({ name: 'roles' })
    ], Role);
    return Role;
}());
exports.Role = Role;
