"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Partner = void 0;
var typeorm_1 = require("typeorm");
var Partner = /** @class */ (function () {
    function Partner() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Partner.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Partner.prototype, "name");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], Partner.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], Partner.prototype, "updated_at");
    Partner = __decorate([
        (0, typeorm_1.Entity)({ name: 'partners' })
    ], Partner);
    return Partner;
}());
exports.Partner = Partner;
