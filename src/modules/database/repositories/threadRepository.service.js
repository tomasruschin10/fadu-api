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
exports.ThreadRepository = void 0;
var common_1 = require("@nestjs/common");
var thread_response_dto_1 = require("../../../controllers/thread/dto/thread-response.dto");
var class_transformer_1 = require("class-transformer");
var ThreadRepository = /** @class */ (function () {
    function ThreadRepository(threadRepository, sharedService) {
        this.threadRepository = threadRepository;
        this.sharedService = sharedService;
    }
    ThreadRepository.prototype.create = function (threadData) {
        return __awaiter(this, void 0, void 0, function () {
            var thread;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        thread = this.threadRepository.create(threadData);
                        return [4 /*yield*/, this.threadRepository.save(thread)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    ThreadRepository.prototype.getAllThreads = function (page, per_page, showUnpublished, faculty_id) {
        if (showUnpublished === void 0) { showUnpublished = false; }
        return __awaiter(this, void 0, void 0, function () {
            var offset, query, filtersQueries, filtersValues, queryResult, dataWithCounters, data, filters;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        offset = (parseInt(page) - 1) * parseInt(per_page);
                        query = this.threadRepository.createQueryBuilder('t')
                            .leftJoinAndSelect('t.moderator', 'moderator')
                            .leftJoinAndSelect('t.user', 'user')
                            .leftJoinAndSelect('t.career', 'career')
                            .leftJoinAndSelect('t.image', 'image')
                            .orderBy('t.created_at', 'ASC')
                            .skip(offset)
                            .take(parseInt(per_page));
                        filtersQueries = [];
                        filtersValues = {};
                        if (!showUnpublished) {
                            filtersQueries.push('t.is_published = :isPublished');
                            filtersValues['isPublished'] = true;
                        }
                        if (faculty_id) {
                            filtersQueries.push('t.faculty_id = :faculty_id OR t.faculty_id IS NULL');
                            filtersValues['faculty_id'] = faculty_id;
                        }
                        if (filtersQueries.length > 0) {
                            query.where(filtersQueries.join(' AND '), filtersValues);
                        }
                        return [4 /*yield*/, query.getMany()];
                    case 1:
                        queryResult = _a.sent();
                        return [4 /*yield*/, Promise.all(queryResult.map(function (thread) { return __awaiter(_this, void 0, void 0, function () {
                                var postTotal;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, this.getPostsCount(thread)];
                                        case 1:
                                            postTotal = _a.sent();
                                            return [2 /*return*/, __assign(__assign({}, thread), { postTotal: postTotal })];
                                    }
                                });
                            }); }))];
                    case 2:
                        dataWithCounters = _a.sent();
                        data = (0, class_transformer_1.plainToInstance)(thread_response_dto_1.ThreadResponseDto, dataWithCounters, { excludeExtraneousValues: true });
                        filters = { filtersQueries: filtersQueries, filtersValues: filtersValues };
                        return [4 /*yield*/, this.sharedService.formatPagination(page, per_page, data, this.threadRepository, filters)];
                    case 3: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    ThreadRepository.prototype.getAllThreadsForUser = function (page, per_page, career_id, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var offset, query, filtersQueries, filtersValues, queryResult, dataWithCounters, data, filters;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        offset = (parseInt(page) - 1) * parseInt(per_page);
                        query = this.threadRepository.createQueryBuilder('t')
                            .leftJoinAndSelect('t.moderator', 'moderator')
                            .leftJoinAndSelect('t.user', 'user')
                            .leftJoinAndSelect('t.career', 'career')
                            .leftJoinAndSelect('t.image', 'image')
                            .orderBy('t.created_at', 'ASC')
                            .skip(offset)
                            .take(parseInt(per_page));
                        filtersQueries = [];
                        filtersValues = {};
                        filtersQueries.push('t.is_published = :isPublished');
                        filtersValues['isPublished'] = true;
                        filtersQueries.push('t.career_id = :career_id OR t.career_id IS NULL');
                        filtersValues['career_id'] = career_id;
                        if (faculty_id) {
                            filtersQueries.push('t.faculty_id = :faculty_id');
                            filtersValues['faculty_id'] = faculty_id;
                        }
                        if (filtersQueries.length > 0) {
                            query.where(filtersQueries.join(' AND '), filtersValues);
                        }
                        return [4 /*yield*/, query.getMany()];
                    case 1:
                        queryResult = _a.sent();
                        return [4 /*yield*/, Promise.all(queryResult.map(function (thread) { return __awaiter(_this, void 0, void 0, function () {
                                var postTotal;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, this.getPostsCount(thread)];
                                        case 1:
                                            postTotal = _a.sent();
                                            return [2 /*return*/, __assign(__assign({}, thread), { postTotal: postTotal })];
                                    }
                                });
                            }); }))];
                    case 2:
                        dataWithCounters = _a.sent();
                        data = (0, class_transformer_1.plainToInstance)(thread_response_dto_1.ThreadResponseDto, dataWithCounters, { excludeExtraneousValues: true });
                        filters = { filtersQueries: filtersQueries, filtersValues: filtersValues };
                        return [4 /*yield*/, this.sharedService.formatPagination(page, per_page, data, this.threadRepository, filters)];
                    case 3: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    ThreadRepository.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var thread, postTotal;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.threadRepository.findOne({ where: { id: id }, relations: ['moderator', 'user', 'career', 'image'] })];
                    case 1:
                        thread = _a.sent();
                        if (!thread) {
                            throw new common_1.NotFoundException();
                        }
                        return [4 /*yield*/, this.getPostsCount(thread)];
                    case 2:
                        postTotal = _a.sent();
                        return [2 /*return*/, __assign(__assign({}, thread), { postTotal: postTotal })];
                }
            });
        });
    };
    ThreadRepository.prototype.update = function (id, threadData) {
        return __awaiter(this, void 0, void 0, function () {
            var thread;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getById(id)];
                    case 1:
                        thread = _a.sent();
                        if (!thread) {
                            throw new Error('Thread not found');
                        }
                        Object.assign(thread, threadData);
                        return [4 /*yield*/, this.threadRepository.save(thread)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.getById(id)];
                    case 3: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    ThreadRepository.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.threadRepository["delete"](id)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    ThreadRepository.prototype.getPostsCount = function (thread) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, thread.postsCount()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    ThreadRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)('THREAD_REPOSITORY'))
    ], ThreadRepository);
    return ThreadRepository;
}());
exports.ThreadRepository = ThreadRepository;
