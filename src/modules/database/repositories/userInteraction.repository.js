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
exports.UserInteractionRepository = void 0;
var common_1 = require("@nestjs/common");
var UserInteractionRepository = /** @class */ (function () {
    function UserInteractionRepository(userInteractionRepository) {
        this.userInteractionRepository = userInteractionRepository;
    }
    UserInteractionRepository.prototype.create = function (userInteraction) {
        return __awaiter(this, void 0, void 0, function () {
            var newInteraction;
            return __generator(this, function (_a) {
                newInteraction = this.userInteractionRepository.create(userInteraction);
                return [2 /*return*/, this.userInteractionRepository.save(newInteraction)];
            });
        });
    };
    UserInteractionRepository.prototype.findById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionRepository.findOne({ where: { id: id } })];
            });
        });
    };
    UserInteractionRepository.prototype.findByUserId = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionRepository.find({ where: { user_id: userId } })];
            });
        });
    };
    UserInteractionRepository.prototype.findByContentTypeAndId = function (contentType, contentId, section_name) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionRepository.find({
                        where: __assign(__assign(__assign(__assign(__assign({ content_type: contentType }, (contentType === 'promotion' && { promotion_id: contentId })), (contentType === 'news' && { news_id: contentId })), (contentType === 'advertisement' && { advertisement_id: contentId })), (contentType === 'modal' && { modal_id: contentId })), (section_name && { section_name: section_name }))
                    })];
            });
        });
    };
    UserInteractionRepository.prototype.update = function (id, userInteraction) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userInteractionRepository.update(id, userInteraction)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, this.findById(id)];
                }
            });
        });
    };
    UserInteractionRepository.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userInteractionRepository["delete"](id)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    UserInteractionRepository.prototype.getInteractionCountByContentType = function (contentType) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionRepository.count({ where: { content_type: contentType } })];
            });
        });
    };
    UserInteractionRepository.prototype.getMostInteractedContent = function (contentType, limit) {
        if (limit === void 0) { limit = 10; }
        return __awaiter(this, void 0, void 0, function () {
            var idField;
            return __generator(this, function (_a) {
                idField = "".concat(contentType, "_id");
                return [2 /*return*/, this.userInteractionRepository
                        .createQueryBuilder('interaction')
                        .select("interaction.".concat(idField), 'contentId')
                        .addSelect('COUNT(*)', 'interactionCount')
                        .where('interaction.content_type = :contentType', { contentType: contentType })
                        .groupBy("interaction.".concat(idField))
                        .orderBy('interactionCount', 'DESC')
                        .limit(limit)
                        .getRawMany()];
            });
        });
    };
    UserInteractionRepository.prototype.listUserInteractionsForPanel = function (page, limit, sortBy, order, filters) {
        if (page === void 0) { page = 1; }
        if (limit === void 0) { limit = 10; }
        if (sortBy === void 0) { sortBy = 'created_at'; }
        if (order === void 0) { order = 'DESC'; }
        return __awaiter(this, void 0, void 0, function () {
            var query, parseDate, startDate, endDate, _a, interactions, total;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        query = this.userInteractionRepository.createQueryBuilder('interaction')
                            .leftJoinAndSelect('interaction.user', 'user')
                            .leftJoinAndSelect('interaction.promotion', 'promotion')
                            .leftJoinAndSelect('interaction.notice', 'notice')
                            .leftJoinAndSelect('interaction.advertisement', 'advertisement')
                            .leftJoinAndSelect('interaction.modal', 'modal')
                            .leftJoinAndSelect('interaction.offer', 'offer');
                        if (filters) {
                            if (filters.email) {
                                query.andWhere('user.email = :email', { email: filters.email });
                            }
                            if (filters.contentType) {
                                query.andWhere('interaction.content_type = :contentType', { contentType: filters.contentType });
                            }
                            if (filters.interactionType) {
                                query.andWhere('interaction.interaction_type = :interactionType', { interactionType: filters.interactionType });
                            }
                            if (filters.startDate && filters.endDate) {
                                parseDate = function (dateString) {
                                    var _a = dateString.split('-').map(Number), day = _a[0], month = _a[1], year = _a[2];
                                    return new Date(year, month - 1, day);
                                };
                                startDate = parseDate(filters.startDate);
                                endDate = parseDate(filters.endDate);
                                endDate.setHours(23, 59, 59, 999);
                                query.andWhere('interaction.created_at BETWEEN :startDate AND :endDate', { startDate: startDate, endDate: endDate });
                            }
                        }
                        return [4 /*yield*/, query
                                .orderBy("interaction.".concat(sortBy), order)
                                .skip((page - 1) * limit)
                                .take(limit)
                                .getManyAndCount()];
                    case 1:
                        _a = _b.sent(), interactions = _a[0], total = _a[1];
                        return [2 /*return*/, { interactions: interactions, total: total }];
                }
            });
        });
    };
    UserInteractionRepository.prototype.getAllUserInteractionsForExport = function (filters) {
        return __awaiter(this, void 0, void 0, function () {
            var query, parseDate, startDate, endDate;
            return __generator(this, function (_a) {
                query = this.userInteractionRepository.createQueryBuilder('interaction')
                    .leftJoinAndSelect('interaction.user', 'user')
                    .leftJoinAndSelect('interaction.promotion', 'promotion')
                    .leftJoinAndSelect('interaction.notice', 'notice')
                    .leftJoinAndSelect('interaction.advertisement', 'advertisement')
                    .leftJoinAndSelect('interaction.modal', 'modal')
                    .leftJoinAndSelect('interaction.offer', 'offer');
                if (filters) {
                    if (filters.email) {
                        query.andWhere('user.email = :email', { email: filters.email });
                    }
                    if (filters.contentType) {
                        query.andWhere('interaction.content_type = :contentType', { contentType: filters.contentType });
                    }
                    if (filters.interactionType) {
                        query.andWhere('interaction.interaction_type = :interactionType', { interactionType: filters.interactionType });
                    }
                    if (filters.startDate && filters.endDate) {
                        parseDate = function (dateString) {
                            var _a = dateString.split('-').map(Number), day = _a[0], month = _a[1], year = _a[2];
                            return new Date(year, month - 1, day);
                        };
                        startDate = parseDate(filters.startDate);
                        endDate = parseDate(filters.endDate);
                        endDate.setHours(23, 59, 59, 999);
                        query.andWhere('interaction.created_at BETWEEN :startDate AND :endDate', { startDate: startDate, endDate: endDate });
                    }
                }
                return [2 /*return*/, query.getMany()];
            });
        });
    };
    UserInteractionRepository.prototype.deleteInteractionsForUser = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userInteractionRepository["delete"]({ user_id: userId })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    UserInteractionRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)('USER_INTERACTION_REPOSITORY'))
    ], UserInteractionRepository);
    return UserInteractionRepository;
}());
exports.UserInteractionRepository = UserInteractionRepository;
