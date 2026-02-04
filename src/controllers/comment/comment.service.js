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
exports.CommentService = void 0;
var common_1 = require("@nestjs/common");
var response_comment_dto_1 = require("./dto/response-comment.dto");
var class_transformer_1 = require("class-transformer");
var CommentService = /** @class */ (function () {
    function CommentService(commentRepository, postRepository, userActionService) {
        this.commentRepository = commentRepository;
        this.postRepository = postRepository;
        this.userActionService = userActionService;
    }
    CommentService.prototype.create = function (commentData) {
        return __awaiter(this, void 0, void 0, function () {
            var post, comment;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.postRepository.getById(commentData.post_id)];
                    case 1:
                        post = _a.sent();
                        if (!post) {
                            throw new common_1.NotFoundException("Post with ID ".concat(commentData.post_id, " not found"));
                        }
                        return [4 /*yield*/, this.commentRepository.create(commentData)];
                    case 2:
                        comment = _a.sent();
                        return [4 /*yield*/, this.userActionService.checkAndCreateAction('PARTICIPATE_FORUM', commentData.user_id)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, this.toResponseDto(comment)];
                }
            });
        });
    };
    CommentService.prototype.getAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            var comments;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.commentRepository.getAll()];
                    case 1:
                        comments = _a.sent();
                        return [2 /*return*/, comments.map(function (comment) { return _this.toResponseDto(comment); })];
                }
            });
        });
    };
    CommentService.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var comment;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.commentRepository.getById(id)];
                    case 1:
                        comment = _a.sent();
                        if (!comment) {
                            throw new common_1.NotFoundException("Comment with ID ".concat(id, " not found"));
                        }
                        return [2 /*return*/, this.toResponseDto(comment)];
                }
            });
        });
    };
    CommentService.prototype.update = function (id, commentData) {
        return __awaiter(this, void 0, void 0, function () {
            var actualComment, post, updatedComment;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.commentRepository.getById(id)];
                    case 1:
                        actualComment = _a.sent();
                        if (!actualComment) {
                            throw new common_1.NotFoundException("Comment with ID ".concat(id, " not found"));
                        }
                        return [4 /*yield*/, this.postRepository.getById(commentData.post_id)];
                    case 2:
                        post = _a.sent();
                        if (!post) {
                            throw new common_1.NotFoundException("Post with ID ".concat(commentData.post_id, " not found"));
                        }
                        commentData.post_id = actualComment.post_id; // Set post_id to actual post_id before updating
                        commentData.user_id = actualComment.user_id; // Set user_id to actual user_id before updating
                        return [4 /*yield*/, this.commentRepository.update(id, commentData)];
                    case 3:
                        updatedComment = _a.sent();
                        return [2 /*return*/, this.toResponseDto(updatedComment)];
                }
            });
        });
    };
    CommentService.prototype.softDelete = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.commentRepository.softDelete(id)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    CommentService.prototype.getCommentsByPostId = function (postId) {
        return __awaiter(this, void 0, void 0, function () {
            var post, comments;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.postRepository.getById(postId)];
                    case 1:
                        post = _a.sent();
                        if (!post) {
                            throw new common_1.NotFoundException("Post with ID ".concat(postId, " not found"));
                        }
                        return [4 /*yield*/, this.commentRepository.getCommentsByPostId(postId)];
                    case 2:
                        comments = _a.sent();
                        return [2 /*return*/, comments.map(function (comment) { return _this.toResponseDto(comment); })];
                }
            });
        });
    };
    CommentService.prototype.getCommentsByUserId = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var comments;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.commentRepository.getCommentsByUserId(userId)];
                    case 1:
                        comments = _a.sent();
                        return [2 /*return*/, comments.map(function (comment) { return _this.toResponseDto(comment); })];
                }
            });
        });
    };
    CommentService.prototype.countCommentsByPostId = function (postId) {
        return __awaiter(this, void 0, void 0, function () {
            var post;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.postRepository.getById(postId)];
                    case 1:
                        post = _a.sent();
                        if (!post) {
                            throw new common_1.NotFoundException("Post with ID ".concat(postId, " not found"));
                        }
                        return [4 /*yield*/, this.commentRepository.countCommentsByPostId(postId)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    CommentService.prototype.getRecentComments = function (limit) {
        if (limit === void 0) { limit = 10; }
        return __awaiter(this, void 0, void 0, function () {
            var comments;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.commentRepository.getRecentComments(limit)];
                    case 1:
                        comments = _a.sent();
                        return [2 /*return*/, comments];
                }
            });
        });
    };
    CommentService.prototype.toResponseDto = function (comment) {
        return (0, class_transformer_1.plainToClass)(response_comment_dto_1.CommentResponseDto, comment, { excludeExtraneousValues: true });
    };
    CommentService = __decorate([
        (0, common_1.Injectable)()
    ], CommentService);
    return CommentService;
}());
exports.CommentService = CommentService;
