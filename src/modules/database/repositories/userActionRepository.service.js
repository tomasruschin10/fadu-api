"use strict";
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
exports.UserActionRepository = void 0;
var common_1 = require("@nestjs/common");
var UserActionRepository = /** @class */ (function () {
    function UserActionRepository(userActionRepository) {
        this.userActionRepository = userActionRepository;
    }
    UserActionRepository.prototype.create = function (createUserActionDto) {
        return __awaiter(this, void 0, void 0, function () {
            var userAction;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        userAction = this.userActionRepository.create(createUserActionDto);
                        return [4 /*yield*/, this.userActionRepository.save(userAction)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserActionRepository.prototype.findAll = function (page, limit, faculty_id, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            var queryBuilder, parseDate, start, end, _a, actions, total;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        queryBuilder = this.userActionRepository.createQueryBuilder('userAction')
                            .leftJoinAndSelect('userAction.user', 'user')
                            .leftJoinAndSelect('userAction.action', 'action')
                            .leftJoinAndSelect('action.type', 'type')
                            .orderBy('userAction.id', 'DESC')
                            .skip((page - 1) * limit)
                            .take(limit);
                        // Aplicar filtro de fecha si se proporciona
                        if (startDate && endDate) {
                            parseDate = function (dateString) {
                                var _a = dateString.split('-').map(Number), day = _a[0], month = _a[1], year = _a[2];
                                return new Date(year, month - 1, day);
                            };
                            start = parseDate(startDate);
                            end = parseDate(endDate);
                            end.setHours(23, 59, 59, 999); // Set to end of day
                            queryBuilder.andWhere('userAction.created_at BETWEEN :start AND :end', {
                                start: start,
                                end: end
                            });
                        }
                        // Aplicar filtro de facultad si se proporciona
                        if (faculty_id) {
                            queryBuilder.andWhere('user.faculty_id = :faculty_id', { faculty_id: faculty_id });
                        }
                        return [4 /*yield*/, queryBuilder.getManyAndCount()];
                    case 1:
                        _a = _b.sent(), actions = _a[0], total = _a[1];
                        return [2 /*return*/, { actions: actions, total: total }];
                }
            });
        });
    };
    UserActionRepository.prototype.findAllForExport = function (faculty_id, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            var queryBuilder, parseDate, start, end;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        queryBuilder = this.userActionRepository.createQueryBuilder('userAction')
                            .leftJoinAndSelect('userAction.user', 'user')
                            .leftJoinAndSelect('userAction.action', 'action')
                            .leftJoinAndSelect('action.type', 'type')
                            .orderBy('userAction.id', 'DESC');
                        // Aplicar filtro de fecha si se proporciona
                        if (startDate && endDate) {
                            parseDate = function (dateString) {
                                var _a = dateString.split('-').map(Number), day = _a[0], month = _a[1], year = _a[2];
                                return new Date(year, month - 1, day);
                            };
                            start = parseDate(startDate);
                            end = parseDate(endDate);
                            end.setHours(23, 59, 59, 999); // Set to end of day
                            queryBuilder.andWhere('userAction.created_at BETWEEN :start AND :end', {
                                start: start,
                                end: end
                            });
                        }
                        // Aplicar filtro de facultad si se proporciona
                        if (faculty_id) {
                            queryBuilder.andWhere('user.faculty_id = :faculty_id', { faculty_id: faculty_id });
                        }
                        return [4 /*yield*/, queryBuilder.getMany()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserActionRepository.prototype.findOne = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var userAction;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository.findOne({
                            where: { id: id },
                            relations: ['user', 'action']
                        })];
                    case 1:
                        userAction = _a.sent();
                        if (!userAction) {
                            throw new common_1.NotFoundException("UserAction with ID \"".concat(id, "\" not found"));
                        }
                        return [2 /*return*/, userAction];
                }
            });
        });
    };
    UserActionRepository.prototype.update = function (id, updateUserActionDto) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository.update(id, updateUserActionDto)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, this.findOne(id)];
                }
            });
        });
    };
    UserActionRepository.prototype.remove = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository["delete"](id)];
                    case 1:
                        result = _a.sent();
                        if (result.affected === 0) {
                            throw new common_1.NotFoundException("UserAction with ID \"".concat(id, "\" not found"));
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    UserActionRepository.prototype.findByUserId = function (userId, action_type_id, order, limit) {
        if (order === void 0) { order = 'DESC'; }
        if (limit === void 0) { limit = 10; }
        return __awaiter(this, void 0, void 0, function () {
            var queryBuilder;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        queryBuilder = this.userActionRepository.createQueryBuilder('userAction')
                            .leftJoinAndSelect('userAction.action', 'action')
                            .where('userAction.user_id = :userId', { userId: userId });
                        if (action_type_id) {
                            queryBuilder.andWhere('action.action_type_id = :action_type_id', { action_type_id: action_type_id });
                        }
                        return [4 /*yield*/, queryBuilder
                                .orderBy('userAction.created_at', order)
                                .take(limit)
                                .getMany()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserActionRepository.prototype.findByActionId = function (actionId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository.find({
                            where: { action_id: actionId },
                            relations: ['user']
                        })];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserActionRepository.prototype.getTotalPointsForUser = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository
                            .createQueryBuilder('userAction')
                            .where('userAction.user_id = :userId', { userId: userId })
                            .select('SUM(userAction.points_earned)', 'totalPoints')
                            .getRawOne()];
                    case 1:
                        result = _a.sent();
                        return [2 /*return*/, result.totalPoints || 0];
                }
            });
        });
    };
    UserActionRepository.prototype.deleteActionsForUser = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository["delete"]({ user_id: userId })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    UserActionRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)('ACTIONS_USER_REPOSITORY'))
    ], UserActionRepository);
    return UserActionRepository;
}());
exports.UserActionRepository = UserActionRepository;
