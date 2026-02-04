"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
exports.Thread = void 0;
var typeorm_1 = require("typeorm");
var post_entity_1 = require("./post.entity");
var user_entity_1 = require("./user.entity");
var career_entity_1 = require("./career.entity");
var image_entity_1 = require("./image.entity");
var faculty_entity_1 = require("./faculty.entity");
var Thread = /** @class */ (function () {
    function Thread() {
    }
    // Método para cálculo dinámico de posts
    Thread.prototype.postsCount = function () {
        return __awaiter(this, void 0, void 0, function () {
            var postRepository;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(this.posts && this.posts.length > 0)) return [3 /*break*/, 1];
                        return [2 /*return*/, this.posts.length];
                    case 1:
                        postRepository = (0, typeorm_1.getRepository)(post_entity_1.Post);
                        return [4 /*yield*/, postRepository.count({ where: { thread: this } })];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Thread.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Thread.prototype, "name");
    __decorate([
        (0, typeorm_1.Column)('text', { nullable: true })
    ], Thread.prototype, "description");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Thread.prototype, "image_id");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], Thread.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' })
    ], Thread.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' })
    ], Thread.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return post_entity_1.Post; }, function (post) { return post.thread; })
    ], Thread.prototype, "posts");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.moderatedThreads; }, { nullable: true }),
        (0, typeorm_1.JoinColumn)({ name: 'moderator_id' })
    ], Thread.prototype, "moderator");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Thread.prototype, "moderator_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Thread.prototype, "user_id");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.createdThreads; }),
        (0, typeorm_1.JoinColumn)({ name: 'user_id' })
    ], Thread.prototype, "user");
    __decorate([
        (0, typeorm_1.Column)({ "default": false })
    ], Thread.prototype, "is_published");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null })
    ], Thread.prototype, "career_id");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return career_entity_1.Career; }, function (career) { return career.threads; }, { nullable: true }),
        (0, typeorm_1.JoinColumn)({ name: 'career_id' })
    ], Thread.prototype, "career");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return image_entity_1.Image; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'image_id',
            referencedColumnName: 'id'
        })
    ], Thread.prototype, "image");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.threads; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], Thread.prototype, "faculty");
    Thread = __decorate([
        (0, typeorm_1.Entity)({ name: 'threads' })
    ], Thread);
    return Thread;
}());
exports.Thread = Thread;
