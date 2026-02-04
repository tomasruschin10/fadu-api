"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Balance = void 0;
var typeorm_1 = require("typeorm");
var offer_entity_1 = require("./offer.entity");
var Balance = /** @class */ (function () {
    function Balance() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Balance.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, type: 'text' })
    ], Balance.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)({ "default": 0 })
    ], Balance.prototype, "amount");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Balance.prototype, "offer_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Balance.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Balance.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return offer_entity_1.Offer; }, function (offer) { return offer.id; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'offer_id',
            referencedColumnName: 'id'
        })
    ], Balance.prototype, "offer");
    Balance = __decorate([
        (0, typeorm_1.Entity)({ name: 'balances' })
    ], Balance);
    return Balance;
}());
exports.Balance = Balance;
