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
exports.RewardRepository = void 0;
var common_1 = require("@nestjs/common");
var class_transformer_1 = require("class-transformer");
var reward_response_dto_1 = require("../../../controllers/rewards/dto/reward-response.dto");
var RewardRepository = /** @class */ (function () {
    function RewardRepository(rewardRepository, sharedService) {
        this.rewardRepository = rewardRepository;
        this.sharedService = sharedService;
    }
    RewardRepository.prototype.getAll = function (page, per_page, order_by, order_direction, search, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var valid_order_by_options, valid_order_directions, offset, query, results, addParameter, rewardsUnavailable, filteredRewards, data, response;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        valid_order_by_options = ['id', 'points_to_be_claimed'];
                        if (!valid_order_by_options.includes(order_by))
                            throw new common_1.HttpException('Atributo no disponible para ordenamiento', common_1.HttpStatus.BAD_REQUEST);
                        valid_order_directions = ['ASC', 'DESC'];
                        if (!valid_order_directions.includes(order_direction))
                            throw new common_1.HttpException('Ordanamiento invalido', common_1.HttpStatus.BAD_REQUEST);
                        offset = (parseInt(page) - 1) * parseInt(per_page);
                        return [4 /*yield*/, this.rewardRepository.createQueryBuilder('t')
                                .leftJoinAndSelect('t.rewardRequests', 'rewardRequests')
                                .where('t.name LIKE :searchTerm', { searchTerm: "%".concat(search, "%") })
                                .orWhere('t.description LIKE :searchTerm', { searchTerm: "%".concat(search, "%") })
                                .orderBy("t.".concat(order_by), order_direction)
                                .skip(offset)
                                .take(parseInt(per_page))];
                    case 1:
                        query = _a.sent();
                        if (faculty_id) {
                            query.andWhere('t.faculty_id = :faculty_id', { faculty_id: faculty_id });
                        }
                        return [4 /*yield*/, query.getMany()];
                    case 2:
                        results = _a.sent();
                        addParameter = results.map(function (reward) { return (__assign(__assign({}, reward), { amount_available: reward.amount_available })); });
                        rewardsUnavailable = addParameter.filter(function (reward) { return reward.amount_available == 0; }).length;
                        filteredRewards = addParameter.filter(function (reward) { return +reward.amount_available > 0; });
                        data = (0, class_transformer_1.plainToClass)(reward_response_dto_1.RewardResponseDto, filteredRewards, { excludeExtraneousValues: true });
                        return [4 /*yield*/, this.sharedService.formatPagination(page, per_page, data, this.rewardRepository, { filtersQueries: [], filtersValues: {} }, rewardsUnavailable)];
                    case 3:
                        response = _a.sent();
                        return [2 /*return*/, response];
                }
            });
        });
    };
    RewardRepository.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var reward;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardRepository.createQueryBuilder('t')
                            .where("t.id = ".concat(id))
                            .getOne()];
                    case 1:
                        reward = _a.sent();
                        if (!reward) {
                            throw new common_1.HttpException('No encontrado', common_1.HttpStatus.NOT_FOUND);
                        }
                        return [2 /*return*/, reward];
                }
            });
        });
    };
    RewardRepository.prototype.create = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var reward;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardRepository.create(request)];
                    case 1:
                        reward = _a.sent();
                        return [4 /*yield*/, this.rewardRepository.save(reward)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, reward];
                }
            });
        });
    };
    RewardRepository.prototype.findReward = function (reward) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.rewardRepository.createQueryBuilder('t')
                        .where("t.name = '".concat(reward, "' OR t.id = '").concat(reward, "'"))
                        .getOne()];
            });
        });
    };
    RewardRepository.prototype.findNextReward = function (opinionPoints, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var rewardsQuery, rewards, _i, rewards_1, reward, availableAmount;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        rewardsQuery = this.rewardRepository.createQueryBuilder('reward')
                            .leftJoinAndSelect('reward.rewardRequests', 'rewardRequests')
                            .where('reward.points_to_be_claimed > :opinionPoints', { opinionPoints: opinionPoints })
                            .orderBy('reward.points_to_be_claimed', 'ASC');
                        if (faculty_id) {
                            rewardsQuery.andWhere('reward.faculty_id = :faculty_id', { faculty_id: faculty_id });
                        }
                        return [4 /*yield*/, rewardsQuery.getMany()];
                    case 1:
                        rewards = _a.sent();
                        for (_i = 0, rewards_1 = rewards; _i < rewards_1.length; _i++) {
                            reward = rewards_1[_i];
                            availableAmount = reward.amount_available;
                            if (typeof availableAmount === 'number' && availableAmount > 0) {
                                return [2 /*return*/, reward];
                            }
                        }
                        return [2 /*return*/, null];
                }
            });
        });
    };
    RewardRepository.prototype.update = function (id, request) {
        return __awaiter(this, void 0, void 0, function () {
            var reward;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardRepository.findOne(id)];
                    case 1:
                        reward = _a.sent();
                        if (!reward)
                            throw new common_1.HttpException('No encontrado', common_1.HttpStatus.NOT_FOUND);
                        return [4 /*yield*/, this.sharedService.updateObject(reward, request)];
                    case 2:
                        reward = _a.sent();
                        return [4 /*yield*/, this.rewardRepository.save(reward)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, reward];
                }
            });
        });
    };
    RewardRepository.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var reward;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardRepository.findOne(id)];
                    case 1:
                        reward = _a.sent();
                        if (!reward)
                            throw new common_1.HttpException('No encontrado', common_1.HttpStatus.NOT_FOUND);
                        return [4 /*yield*/, this.rewardRepository["delete"](reward.id)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, reward];
                }
            });
        });
    };
    RewardRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)('REWARD_REPOSITORY'))
    ], RewardRepository);
    return RewardRepository;
}());
exports.RewardRepository = RewardRepository;
