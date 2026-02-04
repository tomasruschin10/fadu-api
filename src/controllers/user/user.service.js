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
exports.UserService = void 0;
var common_1 = require("@nestjs/common");
var nestjs_winston_1 = require("@payk/nestjs-winston");
var UserDto_dto_1 = require("./dto/UserDto.dto");
var class_transformer_1 = require("class-transformer");
var UserService = /** @class */ (function () {
    function UserService(userRepository, referralHistoryRepository, sharedService, userActionService) {
        this.userRepository = userRepository;
        this.referralHistoryRepository = referralHistoryRepository;
        this.sharedService = sharedService;
        this.userActionService = userActionService;
        this.logger = new nestjs_winston_1.WinstonLogger(UserService_1.name);
    }
    UserService_1 = UserService;
    UserService.prototype.getAll = function (id, page, per_page, search, faculty_id, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, users, total;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.userRepository.getAll(id, page, per_page, search, faculty_id, startDate, endDate)];
                    case 1:
                        _a = _b.sent(), users = _a.users, total = _a.total;
                        return [2 /*return*/, {
                                data: users,
                                meta: {
                                    current_page: +page,
                                    total_elements: total,
                                    per_page: +per_page,
                                    total_pages: Math.ceil(total / +per_page),
                                    next_page: +page < Math.ceil(total / +per_page) ? +page + 1 : null,
                                    previous_page: +page > 1 ? +page - 1 : null
                                }
                            }];
                }
            });
        });
    };
    UserService.prototype.getAllForExport = function (id, search, faculty_id, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            var users;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.getAllForExport(id, search, faculty_id, startDate, endDate)];
                    case 1:
                        users = (_a.sent()).users;
                        return [2 /*return*/, users];
                }
            });
        });
    };
    UserService.prototype.findById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.findById(id)];
                    case 1:
                        user = _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    UserService.prototype.deleteUser = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository["delete"](id)];
                    case 1:
                        user = _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    UserService.prototype.getUserReferralToken = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var token;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.getReferralToken(id)];
                    case 1:
                        token = _a.sent();
                        return [2 /*return*/, token];
                }
            });
        });
    };
    UserService.prototype.saveReferral = function (token, phoneId) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logger.info("Saving referral history for token: ".concat(token, " and phoneId: ").concat(phoneId));
                        return [4 /*yield*/, this.referralHistoryRepository.saveReferralHistory(token, phoneId)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.userRepository.getUserByToken(token)];
                    case 2:
                        user = _a.sent();
                        if (!user) {
                            this.logger.error("No user found for token: ".concat(token));
                            return [2 /*return*/, 'No user found for token'];
                        }
                        return [4 /*yield*/, this.userActionService.checkAndCreateAction('INVITE_FRIEND', user.id)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, 'Referral history saved successfully!'];
                }
            });
        });
    };
    UserService.prototype.search = function (search, page, per_page) {
        return __awaiter(this, void 0, void 0, function () {
            var users, filters, repositoty, data, response;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.search(page, per_page, search)];
                    case 1:
                        users = _a.sent();
                        filters = {
                            filtersQueries: [
                                't.name LIKE :search',
                                't.lastname LIKE :search',
                                't.email LIKE :search',
                                't.username LIKE :search'
                            ],
                            filtersValues: { search: "%".concat(search, "%") },
                            joinString: ' OR '
                        };
                        repositoty = this.userRepository.getRepository();
                        data = (0, class_transformer_1.plainToClass)(UserDto_dto_1.userDto, users, { excludeExtraneousValues: true });
                        return [4 /*yield*/, this.sharedService.formatPagination(page, per_page, data, repositoty, filters)];
                    case 2:
                        response = _a.sent();
                        return [2 /*return*/, response];
                }
            });
        });
    };
    UserService.prototype.getUsersByPoints = function (page, per_page, orderby, orderDirection, startDate, endDate) {
        if (orderDirection === void 0) { orderDirection = 'DESC'; }
        return __awaiter(this, void 0, void 0, function () {
            var data, parsedData;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.getUsersRankedByPoints(page, per_page, orderby, orderDirection, startDate, endDate)];
                    case 1:
                        data = _a.sent();
                        parsedData = {
                            data: data.data.map(function (usr) { return (0, class_transformer_1.plainToClass)(UserDto_dto_1.userDto, usr, { excludeExtraneousValues: true }); }),
                            meta: data.meta
                        };
                        return [2 /*return*/, parsedData];
                }
            });
        });
    };
    UserService.prototype.getUsersByPointsForExport = function (orderDirection, orderby, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            var data, parsedData;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.getUsersRankedByPointsForExport(orderDirection, orderby, startDate, endDate)];
                    case 1:
                        data = _a.sent();
                        parsedData = data.map(function (usr) { return (0, class_transformer_1.plainToClass)(UserDto_dto_1.userDto, usr, { excludeExtraneousValues: true }); });
                        return [2 /*return*/, parsedData];
                }
            });
        });
    };
    UserService.prototype.getUserPoints = function (id) {
        return this.userRepository.getOpinionPoints(id);
    };
    var UserService_1;
    UserService = UserService_1 = __decorate([
        (0, common_1.Injectable)()
    ], UserService);
    return UserService;
}());
exports.UserService = UserService;
