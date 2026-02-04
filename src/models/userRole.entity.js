"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.UserRole = void 0;
var typeorm_1 = require("typeorm");
var role_entity_1 = require("./role.entity");
var user_entity_1 = require("./user.entity");
var UserRole = /** @class */ (function () {
    function UserRole() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], UserRole.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], UserRole.prototype, "user_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], UserRole.prototype, "role_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], UserRole.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], UserRole.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.userRole; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'user_id',
            referencedColumnName: 'id'
        })
    ], UserRole.prototype, "user");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return role_entity_1.Role; }, function (role) { return role.id; }, { onDelete: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'role_id',
            referencedColumnName: 'id'
        })
    ], UserRole.prototype, "role");
    UserRole = __decorate([
        (0, typeorm_1.Entity)({ name: 'user_roles' })
    ], UserRole);
    return UserRole;
}());
exports.UserRole = UserRole;
