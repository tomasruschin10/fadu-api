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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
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
exports.PostRepository = void 0;
var common_1 = require("@nestjs/common");
var typeorm_1 = require("typeorm");
var post_response_dto_1 = require("../../../controllers/post/dto/post-response.dto");
var class_transformer_1 = require("class-transformer");
var PostRepository = /** @class */ (function () {
    function PostRepository(postRepository, userRepository, sharedService) {
        this.postRepository = postRepository;
        this.userRepository = userRepository;
        this.sharedService = sharedService;
    }
    PostRepository.prototype.create = function (postData) {
        return __awaiter(this, void 0, void 0, function () {
            var user, post;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.findById(postData.user_id)];
                    case 1:
                        user = _a.sent();
                        post = this.postRepository.create(__assign(__assign({}, postData), { user: user }));
                        return [4 /*yield*/, this.postRepository.save(post)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.getById(post.id)];
                    case 3: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PostRepository.prototype.getAll = function (page, per_page, showDeleted, showUnpublished, faculty_id) {
        if (showDeleted === void 0) { showDeleted = false; }
        if (showUnpublished === void 0) { showUnpublished = false; }
        return __awaiter(this, void 0, void 0, function () {
            var offset, query, filtersQueries, filtersValues, queryResult, dataWithCounters, data, filters;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        offset = (parseInt(page) - 1) * parseInt(per_page);
                        query = this.postRepository.createQueryBuilder('t')
                            .leftJoinAndSelect('t.user', 'user')
                            .leftJoinAndSelect('t.thread', 'thread')
                            .leftJoinAndSelect('t.image', 'image')
                            .orderBy('t.is_pinned', 'DESC')
                            .addOrderBy('t.last_activity_at', 'DESC')
                            .skip(offset)
                            .take(parseInt(per_page));
                        filtersQueries = [];
                        filtersValues = {};
                        if (!showDeleted) {
                            filtersQueries.push('t.is_deleted = :isDeleted');
                            filtersValues['isDeleted'] = false;
                        }
                        if (!showUnpublished) {
                            filtersQueries.push('t.is_published = :isPublished');
                            filtersValues['isPublished'] = true;
                        }
                        if (faculty_id) {
                            filtersQueries.push('t.faculty_id = :facultyId');
                            filtersValues['facultyId'] = faculty_id;
                        }
                        if (filtersQueries.length > 0) {
                            query.where(filtersQueries.join(' AND '), filtersValues);
                        }
                        return [4 /*yield*/, query.getMany()];
                    case 1:
                        queryResult = _a.sent();
                        return [4 /*yield*/, Promise.all(queryResult.map(function (post) { return __awaiter(_this, void 0, void 0, function () {
                                var _a, commentsTotal, votesTotal;
                                return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0: return [4 /*yield*/, this.getCountsCommentsAndVotes(post)];
                                        case 1:
                                            _a = _b.sent(), commentsTotal = _a.commentsTotal, votesTotal = _a.votesTotal;
                                            return [2 /*return*/, __assign(__assign({}, post), { commentsTotal: commentsTotal, votesTotal: votesTotal })];
                                    }
                                });
                            }); }))];
                    case 2:
                        dataWithCounters = _a.sent();
                        data = (0, class_transformer_1.plainToInstance)(post_response_dto_1.PostResponseDto, dataWithCounters, { excludeExtraneousValues: true });
                        filters = { filtersQueries: filtersQueries, filtersValues: filtersValues };
                        return [4 /*yield*/, this.sharedService.formatPagination(page, per_page, data, this.postRepository, filters)];
                    case 3: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PostRepository.prototype.getById = function (id, user_id) {
        return __awaiter(this, void 0, void 0, function () {
            var queryBuilder, result, post;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        queryBuilder = this.postRepository.createQueryBuilder('post')
                            .leftJoinAndSelect('post.user', 'user')
                            .leftJoinAndSelect('post.thread', 'thread')
                            .leftJoinAndSelect('post.comments', 'comments')
                            .leftJoinAndSelect('post.votes', 'votes')
                            .leftJoinAndSelect('post.image', 'image')
                            .where('post.id = :id', { id: id })
                            .andWhere('post.is_deleted = :isDeleted', { isDeleted: false });
                        if (user_id) {
                            queryBuilder.addSelect(function (subQuery) {
                                return subQuery
                                    .select('COALESCE(vote.vote_type, 0)')
                                    .from('votes', 'vote')
                                    .where('vote.post_id = post.id')
                                    .andWhere('vote.user_id = :user_id', { user_id: user_id });
                            }, 'user_vote');
                        }
                        return [4 /*yield*/, queryBuilder.getRawAndEntities()];
                    case 1:
                        result = _a.sent();
                        if (result.entities.length === 0) {
                            return [2 /*return*/, null];
                        }
                        post = result.entities[0];
                        if (user_id) {
                            post.userVote = result.raw[0].user_vote || 0;
                        }
                        return [2 /*return*/, post];
                }
            });
        });
    };
    PostRepository.prototype.update = function (id, postData) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.postRepository.update(id, postData)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.getById(id)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PostRepository.prototype.updateStatus = function (id, newStatus) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.postRepository.update(id, { is_published: newStatus })];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.getById(id)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PostRepository.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.postRepository["delete"](id)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PostRepository.prototype.softDelete = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.postRepository.update(id, { is_deleted: true })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PostRepository.prototype.getPostsByUserId = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.postRepository.find({
                            where: { user_id: userId, is_deleted: false },
                            relations: ['thread', 'comments', 'votes', 'image'],
                            order: { created_at: 'DESC' }
                        })];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PostRepository.prototype.getPostsByThreadId = function (threadId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.postRepository.find({
                            where: { thread_id: threadId, is_deleted: false, is_published: true },
                            relations: ['user', 'comments', 'votes', 'image'],
                            order: { is_pinned: 'DESC', created_at: 'DESC' }
                        })];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PostRepository.prototype.getPinnedPosts = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.postRepository.find({
                            where: { is_pinned: true, is_deleted: false },
                            relations: ['user', 'thread', 'comments', 'votes', 'image'],
                            order: { last_activity_at: 'DESC' }
                        })];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PostRepository.prototype.updateLastActivity = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.postRepository.update(id, { last_activity_at: new Date() })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PostRepository.prototype.getRecentPosts = function (limit, career_id, faculty_id) {
        if (limit === void 0) { limit = 10; }
        return __awaiter(this, void 0, void 0, function () {
            var query;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        query = this.postRepository.createQueryBuilder('post')
                            .leftJoinAndSelect('post.user', 'user')
                            .leftJoinAndSelect('post.thread', 'thread')
                            .leftJoinAndSelect('post.comments', 'comments')
                            .leftJoinAndSelect('post.votes', 'votes')
                            .leftJoinAndSelect('post.image', 'image')
                            .where('post.is_deleted = :isDeleted', { isDeleted: false })
                            .andWhere('post.is_published = :isPublished', { isPublished: true })
                            .andWhere(new typeorm_1.Brackets(function (qb) {
                            qb.where('thread.career_id IS NULL')
                                .orWhere('thread.career_id = :career_id', { career_id: career_id });
                        }))
                            .andWhere('thread.is_published = :isPublished', { isPublished: true })
                            .orderBy('post.created_at', 'DESC')
                            .take(limit);
                        if (faculty_id) {
                            query.andWhere('post.faculty_id = :faculty_id', { faculty_id: faculty_id });
                        }
                        return [4 /*yield*/, query.getMany()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PostRepository.prototype.countPostsByThreadId = function (threadId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.postRepository.count({
                            where: { thread_id: threadId, is_deleted: false }
                        })];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PostRepository.prototype.searchPosts = function (searchTerm, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var query;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        query = this.postRepository.createQueryBuilder('post')
                            .where('post.is_deleted = :isDeleted', { isDeleted: false })
                            .andWhere('(post.title LIKE :searchTerm OR post.content LIKE :searchTerm)', { searchTerm: "%".concat(searchTerm, "%") })
                            .andHaving('post.is_published = :isPublished', { isPublished: true })
                            .leftJoinAndSelect('post.user', 'user')
                            .leftJoinAndSelect('post.thread', 'thread')
                            .leftJoinAndSelect('post.image', 'image')
                            .orderBy('post.last_activity_at', 'DESC');
                        if (faculty_id) {
                            query.andWhere('post.faculty_id = :faculty_id', { faculty_id: faculty_id });
                        }
                        return [4 /*yield*/, query.getMany()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PostRepository.prototype.getCountsCommentsAndVotes = function (post) {
        return __awaiter(this, void 0, void 0, function () {
            var commentsTotal, votesTotal;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, post.commentsCount()];
                    case 1:
                        commentsTotal = _a.sent();
                        return [4 /*yield*/, post.votesCount()];
                    case 2:
                        votesTotal = _a.sent();
                        return [2 /*return*/, { commentsTotal: commentsTotal, votesTotal: votesTotal }];
                }
            });
        });
    };
    PostRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)('POST_REPOSITORY'))
    ], PostRepository);
    return PostRepository;
}());
exports.PostRepository = PostRepository;
