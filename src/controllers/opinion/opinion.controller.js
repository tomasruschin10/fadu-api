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
exports.OpinionController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
var OpinionDto_dto_1 = require("./dto/OpinionDto.dto");
var jwt = require("jsonwebtoken");
var OpinionController = /** @class */ (function () {
    function OpinionController(opinionService) {
        this.opinionService = opinionService;
    }
    OpinionController.prototype.create = function (req, header) {
        return __awaiter(this, void 0, void 0, function () {
            var data, createBody;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        data = jwt.decode(header.authorization.replace('Bearer ', ''));
                        createBody = req;
                        return [4 /*yield*/, this.opinionService.create(createBody, data.userData.id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OpinionController.prototype.getAll = function (req, query) {
        return __awaiter(this, void 0, void 0, function () {
            var faculty_id, userId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        faculty_id = req['facultyId'];
                        userId = (req && req.user && req.user.userId) || null;
                        return [4 /*yield*/, this.opinionService.getAll(query, +faculty_id || null, userId)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OpinionController.prototype.toggleUseful = function (id, req) {
        return __awaiter(this, void 0, void 0, function () {
            var userId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        userId = req.user.userId;
                        return [4 /*yield*/, this.opinionService.toggleUseful(id, userId)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OpinionController.prototype.getAllForWeb = function (query) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionService.getAllForWeb(query)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OpinionController.prototype.getAllForExport = function (req, query) {
        return __awaiter(this, void 0, void 0, function () {
            var faculty_id;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        faculty_id = req['facultyId'];
                        return [4 /*yield*/, this.opinionService.getAllForExport(query, +faculty_id || null)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OpinionController.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionService.getById(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OpinionController.prototype.getByIdWeb = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionService.getById(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OpinionController.prototype.update = function (id, req) {
        return __awaiter(this, void 0, void 0, function () {
            var updateBody;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        updateBody = req;
                        return [4 /*yield*/, this.opinionService.update(id, updateBody)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OpinionController.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionService["delete"](id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OpinionController.prototype.report = function (id, body, req) {
        return __awaiter(this, void 0, void 0, function () {
            var userId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        userId = req.user.userId;
                        return [4 /*yield*/, this.opinionService.report(id, userId, body === null || body === void 0 ? void 0 : body.reason)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OpinionController.prototype.listReports = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionService.listReports()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OpinionController.prototype.dismissReports = function (opinionId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionService.dismissReports(opinionId)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Post)('create'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 400, description: 'Incorrect Data' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct Registration', type: OpinionDto_dto_1.OpinionDto }),
        __param(0, (0, common_1.Body)()),
        __param(1, (0, common_1.Headers)())
    ], OpinionController.prototype, "create");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)('all/'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: OpinionDto_dto_1.OpinionDto }),
        __param(0, (0, common_1.Req)()),
        __param(1, (0, common_1.Query)())
    ], OpinionController.prototype, "getAll");
    __decorate([
        (0, common_1.Get)('all/web'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: OpinionDto_dto_1.OpinionDto }),
        __param(0, (0, common_1.Query)())
    ], OpinionController.prototype, "getAllForWeb");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)('all/export'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: OpinionDto_dto_1.OpinionDto }),
        __param(0, (0, common_1.Req)()),
        __param(1, (0, common_1.Query)())
    ], OpinionController.prototype, "getAllForExport");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)(':id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: OpinionDto_dto_1.OpinionDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], OpinionController.prototype, "getById");
    __decorate([
        (0, common_1.Get)(':id/web'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: OpinionDto_dto_1.OpinionDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], OpinionController.prototype, "getByIdWeb");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Put)('update/:id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 400, description: 'Incorrect Data' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Updated Registration', type: OpinionDto_dto_1.OpinionDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
        __param(1, (0, common_1.Body)())
    ], OpinionController.prototype, "update");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Delete)('delete/:id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Record Removed', type: OpinionDto_dto_1.OpinionDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], OpinionController.prototype, "delete");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)('reports'),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Opiniones reportadas agrupadas' })
    ], OpinionController.prototype, "listReports");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Delete)('reports/:opinionId'),
        (0, swagger_1.ApiParam)({ name: 'opinionId', required: true }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Reports descartados' }),
        __param(0, (0, common_1.Param)('opinionId', common_1.ParseIntPipe))
    ], OpinionController.prototype, "dismissReports");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Post)(':id/useful'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Opinion id' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Toggle useful' }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
        __param(1, (0, common_1.Req)())
    ], OpinionController.prototype, "toggleUseful");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Post)(':id/report'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Opinion id' }),
        (0, swagger_1.ApiResponse)({ status: 201, description: 'Report registered' }),
        (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid reason' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Opinion not found' }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
        __param(1, (0, common_1.Body)()),
        __param(2, (0, common_1.Req)())
    ], OpinionController.prototype, "report");
    OpinionController = __decorate([
        (0, swagger_1.ApiTags)('Opinion'),
        (0, common_1.Controller)('opinion')
    ], OpinionController);
    return OpinionController;
}());
exports.OpinionController = OpinionController;
