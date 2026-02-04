"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.UserModalInteraction = void 0;
var typeorm_1 = require("typeorm");
var user_entity_1 = require("./user.entity");
var modal_entity_1 = require("./modal.entity");
var UserModalInteraction = /** @class */ (function () {
    function UserModalInteraction() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], UserModalInteraction.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], UserModalInteraction.prototype, "user_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], UserModalInteraction.prototype, "modal_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], UserModalInteraction.prototype, "last_viewed");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'user_id',
            referencedColumnName: 'id'
        })
    ], UserModalInteraction.prototype, "user");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return modal_entity_1.Modal; }, function (modal) { return modal.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'modal_id',
            referencedColumnName: 'id'
        })
    ], UserModalInteraction.prototype, "modal");
    UserModalInteraction = __decorate([
        (0, typeorm_1.Entity)({ name: 'user_modal_interactions' })
    ], UserModalInteraction);
    return UserModalInteraction;
}());
exports.UserModalInteraction = UserModalInteraction;
