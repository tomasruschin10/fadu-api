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
exports.ResourceController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
var ResourceDto_dto_1 = require("./dto/ResourceDto.dto");
var platform_express_1 = require("@nestjs/platform-express");
var ResourceController = /** @class */ (function () {
    function ResourceController(resourceService, firestorageService) {
        this.resourceService = resourceService;
        this.firestorageService = firestorageService;
    }
    ResourceController.prototype.create = function (req, file) {
        return __awaiter(this, void 0, void 0, function () {
            var createBody, fileUploaded;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        createBody = req;
                        return [4 /*yield*/, this.uploadFile(file)];
                    case 1:
                        fileUploaded = _a.sent();
                        return [4 /*yield*/, this.resourceService.create(createBody, fileUploaded)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    ResourceController.prototype.getFirstByCareer = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.resourceService.getFirstByCareer()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    // @UseGuards(JwtAuthGuard)
    ResourceController.prototype.getAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.resourceService.getAll()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    ResourceController.prototype.getAllActive = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.resourceService.getAllActive()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    // @UseGuards(JwtAuthGuard)
    ResourceController.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.resourceService.getById(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    ResourceController.prototype.changeApprovedStatus = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.resourceService.updateOfferApprovedStatus(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    ResourceController.prototype.update = function (id, req, file) {
        return __awaiter(this, void 0, void 0, function () {
            var updateBody, fileUploaded, _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        updateBody = req;
                        if (!file) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.uploadFile(file)];
                    case 1:
                        _a = _b.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        _a = null;
                        _b.label = 3;
                    case 3:
                        fileUploaded = _a;
                        return [4 /*yield*/, this.resourceService.update(id, updateBody, fileUploaded)];
                    case 4: return [2 /*return*/, _b.sent()];
                }
            });
        });
    };
    ResourceController.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.resourceService["delete"](id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    ResourceController.prototype.uploadFile = function (file) {
        return __awaiter(this, void 0, void 0, function () {
            var tm;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!file) return [3 /*break*/, 2];
                        tm = Date.now();
                        return [4 /*yield*/, this.firestorageService.uploadFile('resources', file, tm)];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2: throw new common_1.BadRequestException(['File is required']);
                }
            });
        });
    };
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Post)('create'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 400, description: 'Incorrect Data' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct Registration', type: ResourceDto_dto_1.resourceDto }),
        (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image')),
        __param(0, (0, common_1.Body)()),
        __param(1, (0, common_1.UploadedFile)())
    ], ResourceController.prototype, "create");
    __decorate([
        (0, common_1.Get)('all/first'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: ResourceDto_dto_1.resourceDto })
    ], ResourceController.prototype, "getFirstByCareer");
    __decorate([
        (0, common_1.Get)('all'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: ResourceDto_dto_1.resourceDto })
    ], ResourceController.prototype, "getAll");
    __decorate([
        (0, common_1.Get)('all/active'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: ResourceDto_dto_1.resourceDto })
    ], ResourceController.prototype, "getAllActive");
    __decorate([
        (0, common_1.Get)(':id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: ResourceDto_dto_1.resourceDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], ResourceController.prototype, "getById");
    __decorate([
        (0, common_1.Patch)(':id/change-approved-status'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: ResourceDto_dto_1.resourceDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], ResourceController.prototype, "changeApprovedStatus");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Put)('update/:id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 400, description: 'Incorrect Data' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Updated Registration', type: ResourceDto_dto_1.resourceDto }),
        (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image')),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
        __param(1, (0, common_1.Body)()),
        __param(2, (0, common_1.UploadedFile)())
    ], ResourceController.prototype, "update");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Delete)('delete/:id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Record Removed', type: ResourceDto_dto_1.resourceDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], ResourceController.prototype, "delete");
    ResourceController = __decorate([
        (0, swagger_1.ApiTags)('Resource'),
        (0, common_1.Controller)('resource')
    ], ResourceController);
    return ResourceController;
}());
exports.ResourceController = ResourceController;
