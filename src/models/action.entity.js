"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Action = void 0;
var typeorm_1 = require("typeorm");
var user_action_entity_1 = require("./user-action.entity");
var action_type_entity_1 = require("./action-type.entity");
var Action = /** @class */ (function () {
    function Action() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Action.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Action.prototype, "action_type_id");
    __decorate([
        (0, typeorm_1.OneToOne)(function () { return action_type_entity_1.ActionType; }, function (actionType) { return actionType.action; }),
        (0, typeorm_1.JoinColumn)({ name: 'action_type_id' })
    ], Action.prototype, "type");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' })
    ], Action.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' })
    ], Action.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return user_action_entity_1.UserAction; }, function (userAction) { return userAction.action; })
    ], Action.prototype, "userActions");
    Action = __decorate([
        (0, typeorm_1.Entity)({ name: 'actions' })
    ], Action);
    return Action;
}());
exports.Action = Action;
