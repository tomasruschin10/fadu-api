"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.UserAction = void 0;
var typeorm_1 = require("typeorm");
var user_entity_1 = require("./user.entity");
var action_entity_1 = require("./action.entity");
var UserAction = /** @class */ (function () {
    function UserAction() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], UserAction.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], UserAction.prototype, "user_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], UserAction.prototype, "action_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], UserAction.prototype, "points_earned");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' })
    ], UserAction.prototype, "created_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.userActions; }),
        (0, typeorm_1.JoinColumn)({ name: 'user_id' })
    ], UserAction.prototype, "user");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return action_entity_1.Action; }, function (action) { return action.userActions; }),
        (0, typeorm_1.JoinColumn)({ name: 'action_id' })
    ], UserAction.prototype, "action");
    UserAction = __decorate([
        (0, typeorm_1.Entity)({ name: 'user_actions' })
    ], UserAction);
    return UserAction;
}());
exports.UserAction = UserAction;
