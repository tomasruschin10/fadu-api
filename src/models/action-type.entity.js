"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ActionType = void 0;
var typeorm_1 = require("typeorm");
var action_entity_1 = require("./action.entity");
var ActionType_enum_1 = require("../controllers/actionType/ActionType.enum");
var ActionType = /** @class */ (function () {
    function ActionType() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], ActionType.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)({
            type: 'enum',
            "enum": ActionType_enum_1.ActionTypeEnum,
            unique: true
        })
    ], ActionType.prototype, "type");
    __decorate([
        (0, typeorm_1.Column)({ unique: true })
    ], ActionType.prototype, "name");
    __decorate([
        (0, typeorm_1.Column)()
    ], ActionType.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)()
    ], ActionType.prototype, "points");
    __decorate([
        (0, typeorm_1.Column)({ "default": true })
    ], ActionType.prototype, "is_active");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' })
    ], ActionType.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' })
    ], ActionType.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.OneToOne)(function () { return action_entity_1.Action; }, function (action) { return action.type; })
    ], ActionType.prototype, "action");
    ActionType = __decorate([
        (0, typeorm_1.Entity)({ name: 'action_types' })
    ], ActionType);
    return ActionType;
}());
exports.ActionType = ActionType;
