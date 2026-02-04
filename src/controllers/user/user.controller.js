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
exports.UserController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var UserDto_dto_1 = require("./dto/UserDto.dto");
var response_pagination_dto_1 = require("../../modules/shared/dto/response-pagination.dto");
var UserController = /** @class */ (function () {
    function UserController(userService) {
        this.userService = userService;
    }
    // @UseGuards(JwtAuthGuard)
    UserController.prototype.getUsers = function (req, id, search, page, per_page, startDate, endDate) {
        if (search === void 0) { search = ''; }
        if (page === void 0) { page = "1"; }
        if (per_page === void 0) { per_page = "10"; }
        return __awaiter(this, void 0, void 0, function () {
            var faculty_id;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        faculty_id = req['facultyId'];
                        return [4 /*yield*/, this.userService.getAll(id, page, per_page, search, faculty_id || null, startDate, endDate)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserController.prototype.getUsersForExport = function (req, id, search, startDate, endDate) {
        if (search === void 0) { search = ''; }
        return __awaiter(this, void 0, void 0, function () {
            var faculty_id;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        faculty_id = req['facultyId'];
                        return [4 /*yield*/, this.userService.getAllForExport(id, search, faculty_id || null, startDate, endDate)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserController.prototype.search = function (search, page, per_page) {
        if (search === void 0) { search = ''; }
        if (page === void 0) { page = "1"; }
        if (per_page === void 0) { per_page = "10"; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userService.search(search, page, per_page)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserController.prototype.findUser = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userService.findById(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserController.prototype.getReferralToken = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var token;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userService.getUserReferralToken(id)];
                    case 1:
                        token = _a.sent();
                        return [2 /*return*/, { token: token }];
                }
            });
        });
    };
    UserController.prototype.registerReferral = function (token, phoneId) {
        return __awaiter(this, void 0, void 0, function () {
            var response;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userService.saveReferral(token, phoneId)];
                    case 1:
                        response = _a.sent();
                        return [2 /*return*/, { message: response }];
                }
            });
        });
    };
    // @UseGuards(JwtAuthGuard)
    UserController.prototype.deleteUser = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userService.deleteUser(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserController.prototype.getUsersRanking = function (page, per_page, startDate, endDate, order, orderBy) {
        if (page === void 0) { page = '1'; }
        if (per_page === void 0) { per_page = '10'; }
        if (order === void 0) { order = 'DESC'; }
        if (orderBy === void 0) { orderBy = 'totalPoints'; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userService.getUsersByPoints(+page, +per_page, orderBy, order, startDate, endDate)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserController.prototype.getUsersRankingForExport = function (startDate, endDate, order, orderBy) {
        if (order === void 0) { order = 'DESC'; }
        if (orderBy === void 0) { orderBy = 'totalPoints'; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userService.getUsersByPointsForExport(order, orderBy, startDate, endDate)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    __decorate([
        (0, common_1.Get)('all/:id?'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Role identifier (optional)' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: UserDto_dto_1.userDto }),
        __param(0, (0, common_1.Req)()),
        __param(1, (0, common_1.Param)('id')),
        __param(2, (0, common_1.Query)('search')),
        __param(3, (0, common_1.Query)('page')),
        __param(4, (0, common_1.Query)('per_page')),
        __param(5, (0, common_1.Query)('startDate')),
        __param(6, (0, common_1.Query)('endDate'))
    ], UserController.prototype, "getUsers");
    __decorate([
        (0, common_1.Get)('export/:id?'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Role identifier (optional)' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: UserDto_dto_1.userDto }),
        __param(0, (0, common_1.Req)()),
        __param(1, (0, common_1.Param)('id')),
        __param(2, (0, common_1.Query)('search')),
        __param(3, (0, common_1.Query)('startDate')),
        __param(4, (0, common_1.Query)('endDate'))
    ], UserController.prototype, "getUsersForExport");
    __decorate([
        (0, common_1.Get)('search'),
        __param(0, (0, common_1.Query)('search')),
        __param(1, (0, common_1.Query)('page')),
        __param(2, (0, common_1.Query)('per_page'))
    ], UserController.prototype, "search");
    __decorate([
        (0, common_1.Get)(':id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: UserDto_dto_1.userDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], UserController.prototype, "findUser");
    __decorate([
        (0, common_1.Get)('token/:id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: UserDto_dto_1.userDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], UserController.prototype, "getReferralToken");
    __decorate([
        (0, common_1.Post)('register-referral'),
        __param(0, (0, common_1.Query)('token')),
        __param(1, (0, common_1.Query)('phoneId'))
    ], UserController.prototype, "registerReferral");
    __decorate([
        (0, common_1.Delete)(':id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct' }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], UserController.prototype, "deleteUser");
    __decorate([
        (0, common_1.Get)('ranking/points'),
        (0, swagger_1.ApiOperation)({ summary: 'Get users ranked by points' }),
        (0, swagger_1.ApiQuery)({ name: 'page', required: false, type: Number, description: 'Page number' }),
        (0, swagger_1.ApiQuery)({ name: 'per_page', required: false, type: Number, description: 'Items per page' }),
        (0, swagger_1.ApiQuery)({
            name: 'orderBy',
            required: false,
            "enum": ['referralCount', 'opinionCount', 'rewardRequestsCount', 'actionPoints', 'totalPoints'],
            description: 'Field to order by'
        }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Successful', type: response_pagination_dto_1.PaginationResponseDto }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        __param(0, (0, common_1.Query)('page')),
        __param(1, (0, common_1.Query)('per_page')),
        __param(2, (0, common_1.Query)('startDate')),
        __param(3, (0, common_1.Query)('endDate')),
        __param(4, (0, common_1.Query)('order')),
        __param(5, (0, common_1.Query)('orderBy'))
    ], UserController.prototype, "getUsersRanking");
    __decorate([
        (0, common_1.Get)('ranking/points/export'),
        (0, swagger_1.ApiOperation)({ summary: 'Get users ranked by points' }),
        (0, swagger_1.ApiQuery)({ name: 'page', required: false, type: Number, description: 'Page number' }),
        (0, swagger_1.ApiQuery)({ name: 'per_page', required: false, type: Number, description: 'Items per page' }),
        (0, swagger_1.ApiQuery)({
            name: 'orderBy',
            required: false,
            "enum": ['referralCount', 'opinionCount', 'rewardRequestsCount', 'actionPoints', 'totalPoints'],
            description: 'Field to order by'
        }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Successful', type: UserDto_dto_1.userDto, isArray: true }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        __param(0, (0, common_1.Query)('startDate')),
        __param(1, (0, common_1.Query)('endDate')),
        __param(2, (0, common_1.Query)('order')),
        __param(3, (0, common_1.Query)('orderBy'))
    ], UserController.prototype, "getUsersRankingForExport");
    UserController = __decorate([
        (0, swagger_1.ApiTags)('User'),
        (0, common_1.Controller)('user')
    ], UserController);
    return UserController;
}());
exports.UserController = UserController;
