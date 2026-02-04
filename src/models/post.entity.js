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
exports.Post = void 0;
var typeorm_1 = require("typeorm");
var user_entity_1 = require("./user.entity");
var comment_entity_1 = require("./comment.entity");
var vote_entity_1 = require("./vote.entity");
var thread_entity_1 = require("./thread.entity");
var image_entity_1 = require("./image.entity");
var typeorm_2 = require("typeorm");
var faculty_entity_1 = require("./faculty.entity");
var Post = /** @class */ (function () {
    function Post() {
    }
    // Métodos para cálculo dinámico
    Post.prototype.commentsCount = function () {
        return __awaiter(this, void 0, void 0, function () {
            var commentRepository;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!Array.isArray(this.comments)) return [3 /*break*/, 1];
                        // Si los comentarios ya están cargados, filtramos y contamos en memoria
                        return [2 /*return*/, this.comments.filter(function (comment) { return !comment.is_deleted; }).length];
                    case 1:
                        commentRepository = (0, typeorm_2.getRepository)(comment_entity_1.Comment);
                        return [4 /*yield*/, commentRepository.count({
                                where: {
                                    post: { id: this.id },
                                    is_deleted: false
                                }
                            })];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    Post.prototype.votesCount = function () {
        return __awaiter(this, void 0, void 0, function () {
            var voteRepository, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!Array.isArray(this.votes)) return [3 /*break*/, 1];
                        // Si los votos ya están cargados, calculamos la suma en memoria
                        return [2 /*return*/, this.votes.reduce(function (sum, vote) { return sum + vote.vote_type; }, 0)];
                    case 1:
                        voteRepository = (0, typeorm_2.getRepository)(vote_entity_1.Vote);
                        return [4 /*yield*/, voteRepository
                                .createQueryBuilder('vote')
                                .select('SUM(vote.vote_type)', 'sum')
                                .where('vote.post_id = :postId', { postId: this.id })
                                .getRawOne()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result.sum || 0];
                }
            });
        });
    };
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)()
    ], Post.prototype, "id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Post.prototype, "user_id");
    __decorate([
        (0, typeorm_1.Column)()
    ], Post.prototype, "title");
    __decorate([
        (0, typeorm_1.Column)('text')
    ], Post.prototype, "content");
    __decorate([
        (0, typeorm_1.Column)({ "default": false })
    ], Post.prototype, "is_pinned");
    __decorate([
        (0, typeorm_1.Column)({ "default": false })
    ], Post.prototype, "is_deleted");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true, "default": null, type: 'int' })
    ], Post.prototype, "faculty_id");
    __decorate([
        (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' })
    ], Post.prototype, "created_at");
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' })
    ], Post.prototype, "updated_at");
    __decorate([
        (0, typeorm_1.Column)({ type: 'timestamp', "default": function () { return 'CURRENT_TIMESTAMP'; } })
    ], Post.prototype, "last_activity_at");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return user_entity_1.User; }, function (user) { return user.posts; }),
        (0, typeorm_1.JoinColumn)({ name: 'user_id' })
    ], Post.prototype, "user");
    __decorate([
        (0, typeorm_1.Column)()
    ], Post.prototype, "thread_id");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return thread_entity_1.Thread; }, function (thread) { return thread.posts; }),
        (0, typeorm_1.JoinColumn)({ name: 'thread_id' })
    ], Post.prototype, "thread");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return comment_entity_1.Comment; }, function (comment) { return comment.post; })
    ], Post.prototype, "comments");
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return vote_entity_1.Vote; }, function (vote) { return vote.post; })
    ], Post.prototype, "votes");
    __decorate([
        (0, typeorm_1.Column)({ nullable: true })
    ], Post.prototype, "image_id");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return image_entity_1.Image; }, function (image) { return image.posts; }, { nullable: true }),
        (0, typeorm_1.JoinColumn)({ name: 'image_id' })
    ], Post.prototype, "image");
    __decorate([
        (0, typeorm_1.Column)({ "default": false })
    ], Post.prototype, "is_published");
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return faculty_entity_1.Faculty; }, function (faculty) { return faculty.posts; }, { onDelete: 'CASCADE', onUpdate: 'CASCADE' }),
        (0, typeorm_1.JoinColumn)({
            name: 'faculty_id',
            referencedColumnName: 'id'
        })
    ], Post.prototype, "faculty");
    Post = __decorate([
        (0, typeorm_1.Entity)({ name: 'posts' })
    ], Post);
    return Post;
}());
exports.Post = Post;
