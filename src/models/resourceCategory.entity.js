"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ResourceCategory = void 0;
var typeorm_1 = require("typeorm");
var resource_entity_1 = require("./resource.entity");
var ResourceCategory = /** @class */ (function () {
    function ResourceCategory() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], ResourceCategory.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], ResourceCategory.prototype, "name");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: "timestamp" })
    ], ResourceCategory.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true })
    ], ResourceCategory.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return resource_entity_1.Resource; }, function (resources) { return resources.resourceCategory; }, { cascade: true }),
        (0, typeorm_1.JoinColumn)({
            name: 'id',
            referencedColumnName: 'resource_id'
        })
    ], ResourceCategory.prototype, "resources");
    ResourceCategory = __decorate([
        (0, typeorm_1.Entity)({ name: 'resource_categories' })
    ], ResourceCategory);
    return ResourceCategory;
}());
exports.ResourceCategory = ResourceCategory;
