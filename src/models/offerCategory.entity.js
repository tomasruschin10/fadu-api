"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.OfferCategory = void 0;
var typeorm_1 = require("typeorm");
var offer_entity_1 = require("./offer.entity");
var OfferCategory = /** @class */ (function () {
    function OfferCategory() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], OfferCategory.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], OfferCategory.prototype, "name");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], OfferCategory.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], OfferCategory.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return offer_entity_1.Offer; }, function (offers) { return offers.offerCategory; }, { cascade: true }),
        (0, typeorm_1.JoinColumn)({
            name: 'id',
            referencedColumnName: 'offer_category_id'
        })
    ], OfferCategory.prototype, "offers");
    OfferCategory = __decorate([
        (0, typeorm_1.Entity)({ name: 'offer_categories' })
    ], OfferCategory);
    return OfferCategory;
}());
exports.OfferCategory = OfferCategory;
