"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.PostService = void 0;
var common_1 = require("@nestjs/common");
var post_response_dto_1 = require("./dto/post-response.dto");
var class_transformer_1 = require("class-transformer");
var PostService = /** @class */ (function () {
    function PostService(postRepository, userRepository, imageRepository, userActionService, threadRepository, careerRepository) {
        this.postRepository = postRepository;
        this.userRepository = userRepository;
        this.imageRepository = imageRepository;
        this.userActionService = userActionService;
        this.threadRepository = threadRepository;
        this.careerRepository = careerRepository;
        this.logger = new common_1.Logger(PostService_1.name);
    }
    PostService_1 = PostService;
    PostService.prototype.logInfo = function (method, message, data) {
        this.logger.log("[".concat(method, "] ").concat(message), data);
    };
    PostService.prototype.logError = function (method, message, error, data) {
        this.logger.error("[".concat(method, "] ").concat(message), error, data);
    };
    PostService.prototype.addCountersToPost = function (post) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, votesTotal, commentsTotal;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.postRepository.getCountsCommentsAndVotes(post)];
                    case 1:
                        _a = _b.sent(), votesTotal = _a.votesTotal, commentsTotal = _a.commentsTotal;
                        return [2 /*return*/, __assign(__assign({}, post), { votesTotal: votesTotal, commentsTotal: commentsTotal })];
                }
            });
        });
    };
    PostService.prototype.addCountersToPosts = function (posts) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.all(posts.map(function (post) { return _this.addCountersToPost(post); }))];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PostService.prototype.createPost = function (postData, image) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, Thread, newPost, error_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 8, , 9]);
                        return [4 /*yield*/, this.userRepository.findById(postData.user_id)];
                    case 1:
                        _b.sent();
                        if (!image) return [3 /*break*/, 3];
                        _a = postData;
                        return [4 /*yield*/, this.imageRepository.create(image)];
                    case 2:
                        _a.image_id = (_b.sent()).id;
                        return [3 /*break*/, 4];
                    case 3:
                        postData.image_id = null;
                        _b.label = 4;
                    case 4: return [4 /*yield*/, this.threadRepository.getById(postData.thread_id)];
                    case 5:
                        Thread = _b.sent();
                        postData.faculty_id = Thread.faculty_id;
                        return [4 /*yield*/, this.postRepository.create(postData)];
                    case 6:
                        newPost = _b.sent();
                        return [4 /*yield*/, this.userActionService.checkAndCreateAction('PARTICIPATE_FORUM', postData.user_id)];
                    case 7:
                        _b.sent();
                        this.logInfo('createPost', 'Post created successfully', newPost);
                        return [2 /*return*/, this.toResponseDto(newPost)];
                    case 8:
                        error_1 = _b.sent();
                        this.logError('createPost', 'Error creating post', error_1, postData);
                        throw error_1;
                    case 9: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.getAllPosts = function (page, per_page, showDeleted, showUnpublished, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var posts, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.postRepository.getAll(page, per_page, showDeleted, showUnpublished, faculty_id)];
                    case 1:
                        posts = _a.sent();
                        this.logInfo('getAllPosts', "Retrieved ".concat(posts.data.length, " posts"));
                        return [2 /*return*/, posts];
                    case 2:
                        error_2 = _a.sent();
                        this.logError('getAllPosts', 'Error retrieving all posts', error_2);
                        throw error_2;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.getPostById = function (id, user_id) {
        return __awaiter(this, void 0, void 0, function () {
            var post, postWithCounters, error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        return [4 /*yield*/, this.postRepository.getById(id, user_id)];
                    case 1:
                        post = _a.sent();
                        if (!post) {
                            throw new common_1.NotFoundException("Post with id ".concat(id, " not found"));
                        }
                        return [4 /*yield*/, this.addCountersToPost(post)];
                    case 2:
                        postWithCounters = _a.sent();
                        this.logInfo('getPostById', "Retrieved post with id: ".concat(id), post);
                        return [2 /*return*/, this.toResponseDto(postWithCounters)];
                    case 3:
                        error_3 = _a.sent();
                        this.logError('getPostById', "Error retrieving post with id: ".concat(id), error_3);
                        throw error_3;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.updatePost = function (id, postData) {
        return __awaiter(this, void 0, void 0, function () {
            var updatedPost, error_4;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.postRepository.update(id, postData)];
                    case 1:
                        updatedPost = _a.sent();
                        this.logInfo('updatePost', "Updated post with id: ".concat(id), updatedPost);
                        return [2 /*return*/, this.toResponseDto(updatedPost)];
                    case 2:
                        error_4 = _a.sent();
                        this.logError('updatePost', "Error updating post with id: ".concat(id), error_4, postData);
                        throw error_4;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.togglePostStatus = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var post, updatedPost, error_5;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        return [4 /*yield*/, this.postRepository.getById(id)];
                    case 1:
                        post = _a.sent();
                        if (!post) {
                            throw new common_1.NotFoundException('Post not found');
                        }
                        return [4 /*yield*/, this.postRepository.updateStatus(id, !post.is_published)];
                    case 2:
                        updatedPost = _a.sent();
                        this.logInfo('togglePostStatus', "Post status toggled: ".concat(id), updatedPost);
                        return [2 /*return*/, this.toResponseDto(updatedPost)];
                    case 3:
                        error_5 = _a.sent();
                        this.logError('togglePostStatus', "Error toggling post status: ".concat(id), error_5);
                        throw error_5;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.deletePost = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var error_6;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.postRepository["delete"](id)];
                    case 1:
                        _a.sent();
                        this.logInfo('deletePost', "Deleted post with id: ".concat(id));
                        return [3 /*break*/, 3];
                    case 2:
                        error_6 = _a.sent();
                        this.logError('deletePost', "Error deleting post with id: ".concat(id), error_6);
                        throw error_6;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.softDeletePost = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var error_7;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.postRepository.softDelete(id)];
                    case 1:
                        _a.sent();
                        this.logInfo('softDeletePost', "Soft deleted post with id: ".concat(id));
                        return [3 /*break*/, 3];
                    case 2:
                        error_7 = _a.sent();
                        this.logError('softDeletePost', "Error soft deleting post with id: ".concat(id), error_7);
                        throw error_7;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.getPostsByUserId = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var posts, postWithcounters, error_8;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        return [4 /*yield*/, this.postRepository.getPostsByUserId(userId)];
                    case 1:
                        posts = _a.sent();
                        this.logInfo('getPostsByUserId', "Retrieved ".concat(posts.length, " posts for user id: ").concat(userId));
                        return [4 /*yield*/, this.addCountersToPosts(posts)];
                    case 2:
                        postWithcounters = _a.sent();
                        return [2 /*return*/, postWithcounters.map(function (post) { return _this.toResponseDto(post); })];
                    case 3:
                        error_8 = _a.sent();
                        this.logError('getPostsByUserId', "Error retrieving posts for user id: ".concat(userId), error_8);
                        throw error_8;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.getPostsByThreadId = function (threadId) {
        return __awaiter(this, void 0, void 0, function () {
            var posts, postWithCounters, error_9;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        return [4 /*yield*/, this.postRepository.getPostsByThreadId(threadId)];
                    case 1:
                        posts = _a.sent();
                        this.logInfo('getPostsByThreadId', "Retrieved ".concat(posts.length, " posts for thread id: ").concat(threadId));
                        return [4 /*yield*/, this.addCountersToPosts(posts)];
                    case 2:
                        postWithCounters = _a.sent();
                        return [2 /*return*/, postWithCounters.map(function (post) { return _this.toResponseDto(post); })];
                    case 3:
                        error_9 = _a.sent();
                        this.logError('getPostsByThreadId', "Error retrieving posts for thread id: ".concat(threadId), error_9);
                        throw error_9;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.getPinnedPosts = function () {
        return __awaiter(this, void 0, void 0, function () {
            var pinnedPosts, error_10;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.postRepository.getPinnedPosts()];
                    case 1:
                        pinnedPosts = _a.sent();
                        this.logInfo('getPinnedPosts', "Retrieved ".concat(pinnedPosts.length, " pinned posts"));
                        return [2 /*return*/, pinnedPosts.map(function (post) { return _this.toResponseDto(post); })];
                    case 2:
                        error_10 = _a.sent();
                        this.logError('getPinnedPosts', 'Error retrieving pinned posts', error_10);
                        throw error_10;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.updateLastActivity = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var error_11;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.postRepository.updateLastActivity(id)];
                    case 1:
                        _a.sent();
                        this.logInfo('updateLastActivity', "Updated last activity for post id: ".concat(id));
                        return [3 /*break*/, 3];
                    case 2:
                        error_11 = _a.sent();
                        this.logError('updateLastActivity', "Error updating last activity for post id: ".concat(id), error_11);
                        throw error_11;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.getRecentPosts = function (limit, userId) {
        if (limit === void 0) { limit = 10; }
        return __awaiter(this, void 0, void 0, function () {
            var career_id, career, recentPosts, postWithcounters, error_12;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 5, , 6]);
                        return [4 /*yield*/, this.getCareerUser(userId)];
                    case 1:
                        career_id = _a.sent();
                        return [4 /*yield*/, this.careerRepository.getById(career_id)];
                    case 2:
                        career = _a.sent();
                        return [4 /*yield*/, this.postRepository.getRecentPosts(limit, career_id, career.faculty_id)];
                    case 3:
                        recentPosts = _a.sent();
                        this.logInfo('getRecentPosts', "Retrieved ".concat(recentPosts.length, " recent posts"));
                        return [4 /*yield*/, this.addCountersToPosts(recentPosts)];
                    case 4:
                        postWithcounters = _a.sent();
                        return [2 /*return*/, postWithcounters.map(function (post) { return _this.toResponseDto(post); })];
                    case 5:
                        error_12 = _a.sent();
                        this.logError('getRecentPosts', 'Error retrieving recent posts', error_12);
                        throw error_12;
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.countPostsByThreadId = function (threadId) {
        return __awaiter(this, void 0, void 0, function () {
            var count, error_13;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.postRepository.countPostsByThreadId(threadId)];
                    case 1:
                        count = _a.sent();
                        this.logInfo('countPostsByThreadId', "Counted ".concat(count, " posts for thread id: ").concat(threadId));
                        return [2 /*return*/, count];
                    case 2:
                        error_13 = _a.sent();
                        this.logError('countPostsByThreadId', "Error counting posts for thread id: ".concat(threadId), error_13);
                        throw error_13;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.searchPosts = function (searchTerm, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var searchResults, error_14;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.postRepository.searchPosts(searchTerm, faculty_id)];
                    case 1:
                        searchResults = _a.sent();
                        this.logInfo('searchPosts', "Found ".concat(searchResults.length, " posts matching search term: ").concat(searchTerm));
                        return [2 /*return*/, searchResults.map(function (post) { return _this.toResponseDto(post); })];
                    case 2:
                        error_14 = _a.sent();
                        this.logError('searchPosts', "Error searching posts with term: ".concat(searchTerm), error_14);
                        throw error_14;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PostService.prototype.toResponseDto = function (post) {
        return (0, class_transformer_1.plainToClass)(post_response_dto_1.PostResponseDto, post, { excludeExtraneousValues: true });
    };
    PostService.prototype.getCareerUser = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var data, careerId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.findById(userId)];
                    case 1:
                        data = _a.sent();
                        careerId = data.career_id;
                        if (data.userRole[0] && data.userRole[0].role_id !== 2) {
                            return [2 /*return*/, null];
                        }
                        return [2 /*return*/, careerId];
                }
            });
        });
    };
    var PostService_1;
    PostService = PostService_1 = __decorate([
        (0, common_1.Injectable)()
    ], PostService);
    return PostService;
}());
exports.PostService = PostService;
