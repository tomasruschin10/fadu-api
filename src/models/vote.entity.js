"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Vote = void 0;
var typeorm_1 = require("typeorm");
var user_entity_1 = require("./user.entity");
var post_entity_1 = require("./post.entity");
var Vote = /** @class */ (function () {
    function Vote() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Vote.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Vote.prototype, "post_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Vote.prototype, "user_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Vote.prototype, "vote_type");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' })
    ], Vote.prototype, "created_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.votes; }),
        (0, typeorm_1.JoinColumn)({ name: 'user_id' })
    ], Vote.prototype, "user");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return post_entity_1.Post; }, function (post) { return post.votes; }),
        (0, typeorm_1.JoinColumn)({ name: 'post_id' })
    ], Vote.prototype, "post");
    Vote = __decorate([
        (0, typeorm_1.Entity)({ name: 'votes' })
    ], Vote);
    return Vote;
}());
exports.Vote = Vote;
