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
exports.RewardsRequestsService = void 0;
var common_1 = require("@nestjs/common");
var RewardsRequestsService = /** @class */ (function () {
    function RewardsRequestsService(rewardsRequestsRepository, userRepository, rewardRepository, rewardService, userService) {
        this.rewardsRequestsRepository = rewardsRequestsRepository;
        this.userRepository = userRepository;
        this.rewardRepository = rewardRepository;
        this.rewardService = rewardService;
        this.userService = userService;
    }
    RewardsRequestsService.prototype.findAll = function (page, per_page, status, faculty_id, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.rewardsRequestsRepository.getAll(page, per_page, faculty_id, status, startDate, endDate)];
            });
        });
    };
    RewardsRequestsService.prototype.findAllForExport = function (status, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.rewardsRequestsRepository.getAllForExport(status, startDate, endDate)];
            });
        });
    };
    RewardsRequestsService.prototype.findByUser = function (page, per_page, id, status) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userService.findById(id)];
                    case 1:
                        _a.sent(); // Check if the user exists
                        return [2 /*return*/, this.rewardsRequestsRepository.findByUser(id, page, per_page)];
                }
            });
        });
    };
    RewardsRequestsService.prototype.findOne = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var rewardRequestExists;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardsRequestsRepository.getById(id)];
                    case 1:
                        rewardRequestExists = _a.sent();
                        if (!rewardRequestExists)
                            throw new common_1.HttpException('Reward not found', common_1.HttpStatus.BAD_REQUEST);
                        return [2 /*return*/, rewardRequestExists];
                }
            });
        });
    };
    RewardsRequestsService.prototype.findByStatus = function (status) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.rewardsRequestsRepository.findByStatus(status)];
            });
        });
    };
    RewardsRequestsService.prototype.create = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var rewardExists, userOponionPoints, rewardRequest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardRepository.getById(request.reward_id)];
                    case 1:
                        rewardExists = _a.sent();
                        if (!rewardExists)
                            throw new common_1.HttpException('Reward not found', common_1.HttpStatus.BAD_REQUEST);
                        return [4 /*yield*/, this.userRepository.getOpinionPoints(request.user_id)];
                    case 2:
                        userOponionPoints = _a.sent();
                        if (userOponionPoints < rewardExists.points_to_be_claimed)
                            throw new common_1.HttpException('No tienes puntos suficientes', common_1.HttpStatus.BAD_REQUEST);
                        return [4 /*yield*/, this.rewardsRequestsRepository.create(request)];
                    case 3:
                        rewardRequest = _a.sent();
                        return [2 /*return*/, rewardRequest];
                }
            });
        });
    };
    RewardsRequestsService.prototype.updateStatus = function (id, request) {
        return __awaiter(this, void 0, void 0, function () {
            var rewardRequestExists, rewardRequest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardsRequestsRepository.getById(id)];
                    case 1:
                        rewardRequestExists = _a.sent();
                        if (!rewardRequestExists)
                            throw new common_1.HttpException('Reward not found', common_1.HttpStatus.BAD_REQUEST);
                        return [4 /*yield*/, this.rewardsRequestsRepository.updateStatus(id, request.status)];
                    case 2:
                        rewardRequest = _a.sent();
                        return [2 /*return*/, rewardRequest];
                }
            });
        });
    };
    RewardsRequestsService.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var rewardRequestExists, rewardRequest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardsRequestsRepository.getById(id)];
                    case 1:
                        rewardRequestExists = _a.sent();
                        if (!rewardRequestExists)
                            throw new common_1.HttpException('Reward not found', common_1.HttpStatus.BAD_REQUEST);
                        return [4 /*yield*/, this.rewardsRequestsRepository["delete"](id)];
                    case 2:
                        rewardRequest = _a.sent();
                        return [2 /*return*/, rewardRequest];
                }
            });
        });
    };
    RewardsRequestsService = __decorate([
        (0, common_1.Injectable)()
    ], RewardsRequestsService);
    return RewardsRequestsService;
}());
exports.RewardsRequestsService = RewardsRequestsService;
