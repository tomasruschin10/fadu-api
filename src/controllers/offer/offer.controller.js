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
exports.OfferController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
var OfferDto_dto_1 = require("./dto/OfferDto.dto");
var platform_express_1 = require("@nestjs/platform-express");
var jwt = require("jsonwebtoken");
var OfferController = /** @class */ (function () {
    function OfferController(offerService, firestorageService) {
        this.offerService = offerService;
        this.firestorageService = firestorageService;
    }
    OfferController.prototype.create = function (body, files, req) {
        return __awaiter(this, void 0, void 0, function () {
            var filesUploaded, createBody, faculty_id, userId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.uploadFiles(files)];
                    case 1:
                        filesUploaded = _a.sent();
                        createBody = body;
                        faculty_id = req['facultyId'];
                        userId = req.user.userId;
                        createBody.userId = userId;
                        return [4 /*yield*/, this.offerService.create(createBody, filesUploaded, +faculty_id || null)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferController.prototype.changeApprovedStatus = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerService.updateOfferApprovedStatus(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferController.prototype.getAll = function (header, query, onlyAvailable) {
        if (onlyAvailable === void 0) { onlyAvailable = 'false'; }
        return __awaiter(this, void 0, void 0, function () {
            var data, onlyAvailableBool;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        data = jwt.decode(header.authorization.replace('Bearer ', ''));
                        onlyAvailableBool = onlyAvailable === 'true' ? true : false;
                        return [4 /*yield*/, this.offerService.getAll(data.userData.career_id, query.search, onlyAvailableBool)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    //@UseGuards(JwtAuthGuard)
    OfferController.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerService.getById(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferController.prototype.update = function (id, req, file) {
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
                        return [4 /*yield*/, this.offerService.update(id, updateBody, fileUploaded)];
                    case 4: return [2 /*return*/, _b.sent()];
                }
            });
        });
    };
    OfferController.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerService["delete"](id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferController.prototype.getWorkOffers = function (header, query, onlyAvailable) {
        if (onlyAvailable === void 0) { onlyAvailable = 'false'; }
        return __awaiter(this, void 0, void 0, function () {
            var data, onlyAvailableBool;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        data = jwt.decode(header.authorization.replace('Bearer ', ''));
                        onlyAvailableBool = onlyAvailable === 'true' ? true : false;
                        return [4 /*yield*/, this.offerService.getWorkOffers(data.userData.career_id, query.search, onlyAvailableBool)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferController.prototype.getCourseOffers = function (header, query) {
        return __awaiter(this, void 0, void 0, function () {
            var data;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        data = jwt.decode(header.authorization.replace('Bearer ', ''));
                        return [4 /*yield*/, this.offerService.getCourseOffers(data.userData.career_id, query.search)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferController.prototype.getAdminCourseOffers = function (header, query) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerService.getAdminCourseOffers(query.search)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferController.prototype.getAdminWorkOffers = function (header, query) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerService.getAdminWorkOffers(query.search)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferController.prototype.getAdminAll = function (query, req) {
        return __awaiter(this, void 0, void 0, function () {
            var faculty_id;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        faculty_id = req['facultyId'];
                        return [4 /*yield*/, this.offerService.getAdminAll(query.search, faculty_id || null)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferController.prototype.uploadFile = function (file) {
        return __awaiter(this, void 0, void 0, function () {
            var tm;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!file) return [3 /*break*/, 2];
                        tm = Date.now();
                        return [4 /*yield*/, this.firestorageService.uploadFile('offers', file, tm)];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2: throw new common_1.BadRequestException(['Image file is required', file]);
                }
            });
        });
    };
    OfferController.prototype.uploadFiles = function (files) {
        return __awaiter(this, void 0, void 0, function () {
            var tm;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!files) return [3 /*break*/, 2];
                        tm = Date.now();
                        return [4 /*yield*/, this.firestorageService.uploadFiles('offers', files, tm)];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2: throw new common_1.BadRequestException(['Image file is required']);
                }
            });
        });
    };
    __decorate([
        (0, common_1.Post)('create'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('image')),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 400, description: 'Incorrect Data' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct Registration', type: OfferDto_dto_1.offerDto }),
        __param(0, (0, common_1.Body)()),
        __param(1, (0, common_1.UploadedFiles)()),
        __param(2, (0, common_1.Req)())
    ], OfferController.prototype, "create");
    __decorate([
        (0, common_1.Patch)(':id/change-approved-status'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: OfferDto_dto_1.offerDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], OfferController.prototype, "changeApprovedStatus");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)('all'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: OfferDto_dto_1.offerDto }),
        __param(0, (0, common_1.Headers)()),
        __param(1, (0, common_1.Query)()),
        __param(2, (0, common_1.Query)('onlyAvailable'))
    ], OfferController.prototype, "getAll");
    __decorate([
        (0, common_1.Get)(':id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: OfferDto_dto_1.offerDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], OfferController.prototype, "getById");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Put)('update/:id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 400, description: 'Incorrect Data' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Updated Registration', type: OfferDto_dto_1.offerDto }),
        (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image')),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
        __param(1, (0, common_1.Body)()),
        __param(2, (0, common_1.UploadedFile)())
    ], OfferController.prototype, "update");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Delete)('delete/:id'),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'Record Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Record not found' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Record Removed', type: OfferDto_dto_1.offerDto }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], OfferController.prototype, "delete");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)('all/work'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: OfferDto_dto_1.offerDto }),
        __param(0, (0, common_1.Headers)()),
        __param(1, (0, common_1.Query)()),
        __param(2, (0, common_1.Query)('onlyAvailable'))
    ], OfferController.prototype, "getWorkOffers");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)('all/course'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: OfferDto_dto_1.offerDto }),
        __param(0, (0, common_1.Headers)()),
        __param(1, (0, common_1.Query)())
    ], OfferController.prototype, "getCourseOffers");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)('admin/all/course'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: OfferDto_dto_1.offerDto }),
        __param(0, (0, common_1.Headers)()),
        __param(1, (0, common_1.Query)())
    ], OfferController.prototype, "getAdminCourseOffers");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)('admin/all/work'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: OfferDto_dto_1.offerDto }),
        __param(0, (0, common_1.Headers)()),
        __param(1, (0, common_1.Query)())
    ], OfferController.prototype, "getAdminWorkOffers");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)('all/admin'),
        (0, swagger_1.ApiResponse)({ status: 500, description: 'Server Error' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Correct', type: OfferDto_dto_1.offerDto }),
        __param(0, (0, common_1.Query)()),
        __param(1, (0, common_1.Req)())
    ], OfferController.prototype, "getAdminAll");
    OfferController = __decorate([
        (0, swagger_1.ApiTags)('Offer'),
        (0, common_1.Controller)('offer')
    ], OfferController);
    return OfferController;
}());
exports.OfferController = OfferController;
