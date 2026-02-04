"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.LostObject = void 0;
var typeorm_1 = require("typeorm");
var image_entity_1 = require("./image.entity");
var user_entity_1 = require("./user.entity");
var LostObject = /** @class */ (function () {
    function LostObject() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], LostObject.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], LostObject.prototype, "user_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], LostObject.prototype, "title");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, type: 'longtext' })
    ], LostObject.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)()
    ], LostObject.prototype, "image_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], LostObject.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], LostObject.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return image_entity_1.Image; }, function (image) { return image.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'image_id',
            referencedColumnName: 'id'
        })
    ], LostObject.prototype, "image");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'user_id',
            referencedColumnName: 'id'
        })
    ], LostObject.prototype, "user");
    LostObject = __decorate([
        (0, typeorm_1.Entity)({ name: 'lost_objects' })
    ], LostObject);
    return LostObject;
}());
exports.LostObject = LostObject;
