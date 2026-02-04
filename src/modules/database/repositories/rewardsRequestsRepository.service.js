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
exports.RewardsRequestsRepository = void 0;
var common_1 = require("@nestjs/common");
var status_enum_1 = require("../../../controllers/rewards-requests/enum/status.enum");
var reward_request_response_dto_1 = require("../../../controllers/rewards-requests/dto/reward-request-response.dto");
var class_transformer_1 = require("class-transformer");
var helpers_1 = require("../../../utils/helpers");
var RewardsRequestsRepository = /** @class */ (function () {
    function RewardsRequestsRepository(rewardRequestRepository, sharedService, rewardRepository, userRepository) {
        this.rewardRequestRepository = rewardRequestRepository;
        this.sharedService = sharedService;
        this.rewardRepository = rewardRepository;
        this.userRepository = userRepository;
    }
    RewardsRequestsRepository.prototype.getAll = function (page, per_page, faculty_id, status, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            var pageNumber, perPageNumber, offset, queryBuilder, filtersQueries, filtersValues, parsedEndDate, _a, queryResult, total, data, totalPages;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        pageNumber = parseInt(page);
                        perPageNumber = parseInt(per_page);
                        offset = (pageNumber - 1) * perPageNumber;
                        queryBuilder = this.rewardRequestRepository.createQueryBuilder('t')
                            .leftJoinAndSelect('t.user', 'user')
                            .leftJoinAndSelect('t.reward', 'reward')
                            .orderBy('t.id', 'DESC');
                        filtersQueries = [];
                        filtersValues = {};
                        if (status) {
                            filtersQueries.push('t.status = :status');
                            filtersValues['status'] = status;
                        }
                        if (startDate && endDate) {
                            parsedEndDate = (0, helpers_1.parseDate)(endDate);
                            parsedEndDate.setHours(23, 59, 59, 999);
                            filtersQueries.push('t.created_at BETWEEN :startDate AND :endDate');
                            filtersValues['startDate'] = (0, helpers_1.parseDate)(startDate);
                            filtersValues['endDate'] = parsedEndDate;
                        }
                        if (faculty_id !== null && faculty_id !== undefined) {
                            filtersQueries.push('user.faculty_id = :faculty_id');
                            filtersValues['faculty_id'] = +faculty_id;
                        }
                        if (filtersQueries.length > 0) {
                            queryBuilder.where(filtersQueries.join(' AND '), filtersValues);
                        }
                        return [4 /*yield*/, queryBuilder
                                .skip(offset)
                                .take(perPageNumber)
                                .getManyAndCount()];
                    case 1:
                        _a = _b.sent(), queryResult = _a[0], total = _a[1];
                        data = (0, class_transformer_1.plainToClass)(reward_request_response_dto_1.RewardRequestResponseDto, queryResult, {
                            excludeExtraneousValues: true
                        });
                        totalPages = Math.ceil(total / perPageNumber);
                        return [2 /*return*/, {
                                data: data,
                                meta: {
                                    current_page: pageNumber,
                                    total_elements: total,
                                    per_page: perPageNumber,
                                    total_pages: totalPages,
                                    next_page: pageNumber < totalPages ? pageNumber + 1 : null,
                                    previous_page: pageNumber > 1 ? pageNumber - 1 : null
                                }
                            }];
                }
            });
        });
    };
    RewardsRequestsRepository.prototype.getAllForExport = function (status, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            var query, parseDate_1, rewardRequests, parsedData;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        query = this.rewardRequestRepository.createQueryBuilder('t')
                            .leftJoinAndSelect('t.user', 'user')
                            .leftJoinAndSelect('t.reward', 'reward')
                            .orderBy('t.id', 'DESC');
                        if (status) {
                            query.where('t.status = :status', { status: status });
                        }
                        if (startDate && endDate) {
                            parseDate_1 = function (dateString) {
                                var _a = dateString.split('-').map(Number), day = _a[0], month = _a[1], year = _a[2];
                                return new Date(year, month - 1, day);
                            };
                            query.where('t.created_at BETWEEN :startDate AND :endDate', {
                                startDate: parseDate_1(startDate),
                                endDate: parseDate_1(endDate).setHours(23, 59, 59, 999)
                            });
                        }
                        return [4 /*yield*/, query.getMany()];
                    case 1:
                        rewardRequests = _a.sent();
                        parsedData = (0, class_transformer_1.plainToClass)(reward_request_response_dto_1.RewardRequestResponseDto, rewardRequests, { excludeExtraneousValues: true });
                        return [2 /*return*/, parsedData];
                }
            });
        });
    };
    RewardsRequestsRepository.prototype.findByUser = function (id, page, per_page, status) {
        return __awaiter(this, void 0, void 0, function () {
            var offset, rewardRequest, data;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        offset = (parseInt(page) - 1) * parseInt(per_page);
                        return [4 /*yield*/, this.rewardRequestRepository.createQueryBuilder('t')
                                .leftJoinAndSelect('t.user', 'user')
                                .leftJoinAndSelect('t.reward', 'reward')
                                .where("user.id = ".concat(id))
                                .skip(offset)
                                .take(parseInt(per_page))
                                .getMany()];
                    case 1:
                        rewardRequest = _a.sent();
                        data = (0, class_transformer_1.plainToClass)(reward_request_response_dto_1.RewardRequestResponseDto, rewardRequest, { excludeExtraneousValues: true });
                        return [4 /*yield*/, this.sharedService.formatPagination(page, per_page, data, this.rewardRequestRepository)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    RewardsRequestsRepository.prototype.findByStatus = function (status) {
        return __awaiter(this, void 0, void 0, function () {
            var rewardRequests;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardRequestRepository.createQueryBuilder('t')
                            .leftJoinAndSelect('t.user', 'user')
                            .leftJoinAndSelect('t.reward', 'reward')
                            .where('t.status = :status', { status: status })
                            .orderBy('t.id', 'DESC')
                            .getMany()];
                    case 1:
                        rewardRequests = _a.sent();
                        return [2 /*return*/, rewardRequests];
                }
            });
        });
    };
    RewardsRequestsRepository.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var rewardRequest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardRequestRepository.createQueryBuilder('t')
                            .leftJoinAndSelect('t.user', 'user')
                            .leftJoinAndSelect('t.reward', 'reward')
                            .where("t.id = ".concat(id))
                            .getOne()];
                    case 1:
                        rewardRequest = _a.sent();
                        if (!rewardRequest) {
                            throw new common_1.HttpException('No encontrado', common_1.HttpStatus.NOT_FOUND);
                        }
                        return [2 /*return*/, rewardRequest];
                }
            });
        });
    };
    RewardsRequestsRepository.prototype.create = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var reward, user, rewardRequest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardRepository.getById(request.reward_id)];
                    case 1:
                        reward = _a.sent();
                        return [4 /*yield*/, this.userRepository.findById(request.user_id)];
                    case 2:
                        user = _a.sent();
                        rewardRequest = this.rewardRequestRepository.create();
                        rewardRequest.reward = reward;
                        rewardRequest.user = user;
                        return [4 /*yield*/, this.rewardRequestRepository.save(rewardRequest)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, rewardRequest];
                }
            });
        });
    };
    //   // async create(request): Promise<any> {
    //   //     //save reward
    //   //     const reward = await this.rewardsRepository.create(request)
    //   //     await this.rewardsRepository.save(reward)
    //   //     //return
    //   //     return reward
    //   // }
    //   async findReward(reward: string): Promise<Reward> {
    //       return this.rewardRepository.createQueryBuilder('t')
    //           .where(`t.name = '${reward}' OR t.id = '${reward}'`)
    //           .getOne();
    //   }
    //   // async getAll(): Promise<reward[] | string> {
    //   //     return await this.rewardsRepository.createQueryBuilder('t')
    //   //         .orderBy('t.id', 'DESC')
    //   //         .getMany()
    //   // }
    //   // async getById(id): Promise<reward | string> {
    //   //     const reward = await this.rewardsRepository.createQueryBuilder('t')
    //   //         .where(`t.id = ${id}`)
    //   //         .getOne()
    //   //     if (!reward) {
    //   //         throw new HttpException('error! record not found', HttpStatus.NOT_FOUND);
    //   //     }
    //   //     return reward;
    //   // }
    //   async update(id: number, request): Promise<any> {
    //     let reward = await this.rewardRepository.findOne(id);
    //     if (!reward)
    //       throw new HttpException('No encontrado', HttpStatus.NOT_FOUND);
    //     reward = await this.sharedService.updateObject(reward, request)
    //     await this.rewardRepository.save(reward);
    //     return reward;
    //   }
    RewardsRequestsRepository.prototype.updateStatus = function (id, status) {
        return __awaiter(this, void 0, void 0, function () {
            var rewardRequest, isAlreadyApproved, isAlreadyRejected;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardRequestRepository.findOne(id)];
                    case 1:
                        rewardRequest = _a.sent();
                        if (!rewardRequest)
                            throw new common_1.HttpException('No encontrado', common_1.HttpStatus.NOT_FOUND);
                        isAlreadyApproved = rewardRequest.status === status_enum_1.RewardsRequestStatus.APPROVED;
                        if (isAlreadyApproved)
                            throw new common_1.HttpException('Solicitud ya fue aprovada', common_1.HttpStatus.BAD_REQUEST);
                        isAlreadyRejected = rewardRequest.status === status_enum_1.RewardsRequestStatus.REJECTED;
                        if (isAlreadyRejected)
                            throw new common_1.HttpException('Solicitud ya fue rechazada', common_1.HttpStatus.BAD_REQUEST);
                        return [4 /*yield*/, this.sharedService.updateObject(rewardRequest, { status: status })];
                    case 2:
                        rewardRequest = _a.sent();
                        return [4 /*yield*/, this.rewardRequestRepository.save(rewardRequest)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, { statusCode: 200, message: 'Actualizado' }];
                }
            });
        });
    };
    RewardsRequestsRepository.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var rewardRequest, isAlreadyApproved, isAlreadyRejected;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardRequestRepository.findOne(id)];
                    case 1:
                        rewardRequest = _a.sent();
                        if (!rewardRequest)
                            throw new common_1.HttpException('No encontrado', common_1.HttpStatus.NOT_FOUND);
                        isAlreadyApproved = rewardRequest.status === status_enum_1.RewardsRequestStatus.APPROVED;
                        if (isAlreadyApproved)
                            throw new common_1.HttpException('Solicitud ya fue aprovada', common_1.HttpStatus.BAD_REQUEST);
                        isAlreadyRejected = rewardRequest.status === status_enum_1.RewardsRequestStatus.REJECTED;
                        if (isAlreadyRejected)
                            throw new common_1.HttpException('Solicitud ya fue rechazada', common_1.HttpStatus.BAD_REQUEST);
                        return [4 /*yield*/, this.rewardRequestRepository["delete"](rewardRequest.id)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, { statusCode: 200, message: 'Eliminado' }];
                }
            });
        });
    };
    RewardsRequestsRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)('REWARD_REQUEST_REPOSITORY'))
    ], RewardsRequestsRepository);
    return RewardsRequestsRepository;
}());
exports.RewardsRequestsRepository = RewardsRequestsRepository;
