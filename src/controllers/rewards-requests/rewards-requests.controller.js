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
exports.RewardsRequestsController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
var reward_request_response_dto_1 = require("./dto/reward-request-response.dto");
var class_transformer_1 = require("class-transformer");
var response_pagination_dto_1 = require("../../modules/shared/dto/response-pagination.dto");
var RewardsRequestsController = /** @class */ (function () {
    function RewardsRequestsController(rewardsRequestsService) {
        this.rewardsRequestsService = rewardsRequestsService;
    }
    RewardsRequestsController.prototype.getAll = function (req, status, page, per_page, startDate, endDate) {
        if (page === void 0) { page = "1"; }
        if (per_page === void 0) { per_page = "10"; }
        return __awaiter(this, void 0, void 0, function () {
            var faculty_id;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        faculty_id = req['facultyId'];
                        return [4 /*yield*/, this.rewardsRequestsService.findAll(page, per_page, status, faculty_id, startDate, endDate)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    RewardsRequestsController.prototype.getAllForExport = function (status, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardsRequestsService.findAllForExport(status, startDate, endDate)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    RewardsRequestsController.prototype.get = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var rewardRequest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardsRequestsService.findOne(parseInt(id))];
                    case 1:
                        rewardRequest = _a.sent();
                        return [2 /*return*/, (0, class_transformer_1.plainToClass)(reward_request_response_dto_1.RewardRequestResponseDto, rewardRequest, { excludeExtraneousValues: true })];
                }
            });
        });
    };
    RewardsRequestsController.prototype.getByUser = function (id, status, page, per_page) {
        if (page === void 0) { page = "1"; }
        if (per_page === void 0) { per_page = "10"; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardsRequestsService.findByUser(page, per_page, parseInt(id), status)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    RewardsRequestsController.prototype.create = function (req, request) {
        return __awaiter(this, void 0, void 0, function () {
            var data, rewardRequest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        data = {
                            reward_id: req.reward_id,
                            user_id: request.user.userId
                        };
                        return [4 /*yield*/, this.rewardsRequestsService.create(data)];
                    case 1:
                        rewardRequest = _a.sent();
                        return [2 /*return*/, (0, class_transformer_1.plainToClass)(reward_request_response_dto_1.RewardRequestResponseDto, rewardRequest, { excludeExtraneousValues: true })];
                }
            });
        });
    };
    RewardsRequestsController.prototype.update_status = function (req, id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardsRequestsService.updateStatus(id, req)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    RewardsRequestsController.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.rewardsRequestsService["delete"](id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    __decorate([
        (0, common_1.Get)(''),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: response_pagination_dto_1.PaginationResponseDto }),
        __param(0, (0, common_1.Req)()),
        __param(1, (0, common_1.Query)('status')),
        __param(2, (0, common_1.Query)('page')),
        __param(3, (0, common_1.Query)('per_page')),
        __param(4, (0, common_1.Query)('startDate')),
        __param(5, (0, common_1.Query)('endDate'))
    ], RewardsRequestsController.prototype, "getAll");
    __decorate([
        (0, common_1.Get)('export'),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: reward_request_response_dto_1.RewardRequestResponseDto, isArray: true }),
        __param(0, (0, common_1.Query)('status')),
        __param(1, (0, common_1.Query)('startDate')),
        __param(2, (0, common_1.Query)('endDate'))
    ], RewardsRequestsController.prototype, "getAllForExport");
    __decorate([
        (0, common_1.Get)(':id'),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: reward_request_response_dto_1.RewardRequestResponseDto }),
        __param(0, (0, common_1.Param)('id'))
    ], RewardsRequestsController.prototype, "get");
    __decorate([
        (0, common_1.Get)('by-user/:id'),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: reward_request_response_dto_1.RewardRequestResponseDto, isArray: true }),
        __param(0, (0, common_1.Param)('id')),
        __param(1, (0, common_1.Query)('status')),
        __param(2, (0, common_1.Query)('page')),
        __param(3, (0, common_1.Query)('per_page'))
    ], RewardsRequestsController.prototype, "getByUser");
    __decorate([
        (0, common_1.Post)('create'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: reward_request_response_dto_1.RewardRequestResponseDto }),
        __param(0, (0, common_1.Body)()),
        __param(1, (0, common_1.Request)())
    ], RewardsRequestsController.prototype, "create");
    __decorate([
        (0, common_1.Put)('update-status/:id'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct' }),
        __param(0, (0, common_1.Body)()),
        __param(1, (0, common_1.Param)('id'))
    ], RewardsRequestsController.prototype, "update_status");
    __decorate([
        (0, common_1.Delete)('delete/:id'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct' }),
        __param(0, (0, common_1.Param)('id'))
    ], RewardsRequestsController.prototype, "delete");
    RewardsRequestsController = __decorate([
        (0, swagger_1.ApiTags)('Rewards Requests'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Controller)('rewards-requests')
    ], RewardsRequestsController);
    return RewardsRequestsController;
}());
exports.RewardsRequestsController = RewardsRequestsController;
