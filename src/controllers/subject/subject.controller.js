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
exports.SubjectController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
var jwt = require("jsonwebtoken");
var SubjectDto_dto_1 = require("./dto/SubjectDto.dto");
var SubjectController = /** @class */ (function () {
    function SubjectController(subjectService) {
        this.subjectService = subjectService;
    }
    SubjectController.prototype.create = function (req) {
        return __awaiter(this, void 0, void 0, function () {
            var createBody;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        createBody = req;
                        return [4 /*yield*/, this.subjectService.create(createBody)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    SubjectController.prototype.createMany = function (body) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!body.data || body.data.length === 0) {
                            throw new common_1.HttpException('No subjects provided', common_1.HttpStatus.BAD_REQUEST);
                        }
                        return [4 /*yield*/, this.subjectService.createMany(body.data)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    SubjectController.prototype.getAll = function (header) {
        return __awaiter(this, void 0, void 0, function () {
            var data;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        data = jwt.decode(header.authorization.replace('Bearer ', ''));
                        return [4 /*yield*/, this.subjectService.getAll(data.userData.career_id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    SubjectController.prototype.getMany = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectService.getMany()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    SubjectController.prototype.getByCareer = function (header, id) {
        return __awaiter(this, void 0, void 0, function () {
            var data;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        data = jwt.decode(header.authorization.replace('Bearer ', ''));
                        return [4 /*yield*/, this.subjectService.getAll(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    SubjectController.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectService.getById(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    SubjectController.prototype.update = function (id, req) {
        return __awaiter(this, void 0, void 0, function () {
            var updateBody;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        updateBody = req;
                        return [4 /*yield*/, this.subjectService.editOne(+id, updateBody)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    SubjectController.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectService["delete"](id)];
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
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct Registration', type: SubjectDto_dto_1.SubjectResponseDto }),
        __param(0, (0, common_1.Body)())
    ], SubjectController.prototype, "create");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Post)('createMany'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 400, description: 'Incorrect Data' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct Registration', type: SubjectDto_dto_1.CreateSubjectsPayloadDto }),
        __param(0, (0, common_1.Body)())
    ], SubjectController.prototype, "createMany");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)('all'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: SubjectDto_dto_1.SubjectResponseDto }),
        __param(0, (0, common_1.Headers)())
    ], SubjectController.prototype, "getAll");
    __decorate([
        (0, common_1.Get)('all/web'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: SubjectDto_dto_1.SubjectResponseDto })
    ], SubjectController.prototype, "getMany");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)('career/:id'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        __param(0, (0, common_1.Headers)()),
        __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], SubjectController.prototype, "getByCareer");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)(':id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: SubjectDto_dto_1.SubjectResponseDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], SubjectController.prototype, "getById");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Put)('update/:id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 400, description: 'Incorrect Data' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Updated Registration', type: SubjectDto_dto_1.SubjectResponseDto }),
        __param(0, (0, common_1.Param)('id')),
        __param(1, (0, common_1.Body)())
    ], SubjectController.prototype, "update");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Delete)('delete/:id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Record Removed', type: SubjectDto_dto_1.SubjectResponseDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], SubjectController.prototype, "delete");
    SubjectController = __decorate([
        (0, swagger_1.ApiTags)('Subject'),
        (0, common_1.Controller)('subject')
    ], SubjectController);
    return SubjectController;
}());
exports.SubjectController = SubjectController;
