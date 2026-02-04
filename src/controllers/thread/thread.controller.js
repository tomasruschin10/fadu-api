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
exports.ThreadController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var thread_response_dto_1 = require("./dto/thread-response.dto");
var response_pagination_dto_1 = require("../../modules/shared/dto/response-pagination.dto");
var jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
var platform_express_1 = require("@nestjs/platform-express");
var ThreadController = /** @class */ (function () {
    function ThreadController(threadService, firestorageService) {
        this.threadService = threadService;
        this.firestorageService = firestorageService;
    }
    ThreadController.prototype.getAllThreads = function (req, page, per_page, showUnpublished) {
        if (page === void 0) { page = '1'; }
        if (per_page === void 0) { per_page = '10'; }
        if (showUnpublished === void 0) { showUnpublished = false; }
        return __awaiter(this, void 0, void 0, function () {
            var faculty_id;
            return __generator(this, function (_a) {
                faculty_id = req['facultyId'];
                return [2 /*return*/, this.threadService.getAllThreads(page, per_page, showUnpublished, faculty_id || null)];
            });
        });
    };
    ThreadController.prototype.getAllThreadsForUser = function (page, per_page, req) {
        if (page === void 0) { page = '1'; }
        if (per_page === void 0) { per_page = '10'; }
        return __awaiter(this, void 0, void 0, function () {
            var userId;
            return __generator(this, function (_a) {
                userId = req.user.userId;
                return [2 /*return*/, this.threadService.getAllThreadsForUser(page, per_page, +userId)];
            });
        });
    };
    ThreadController.prototype.getThreadById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.threadService.getThreadById(id)];
            });
        });
    };
    ThreadController.prototype.createThread = function (threadData, req, file) {
        return __awaiter(this, void 0, void 0, function () {
            var fileUploaded, faculty_id;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        threadData.user_id = req.user.userId;
                        return [4 /*yield*/, this.uploadFile(file)];
                    case 1:
                        fileUploaded = _a.sent();
                        faculty_id = req['facultyId'];
                        threadData.faculty_id = faculty_id || null;
                        return [2 /*return*/, this.threadService.createThread(threadData, fileUploaded)];
                }
            });
        });
    };
    ThreadController.prototype.updateThread = function (id, threadData) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.threadService.updateThread(id, threadData)];
            });
        });
    };
    ThreadController.prototype.toggleThreadPublishStatus = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.threadService.toggleThreadPublishStatus(id)];
            });
        });
    };
    ThreadController.prototype.deleteThread = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.threadService.deleteThread(id)];
            });
        });
    };
    ThreadController.prototype.uploadFile = function (file) {
        return __awaiter(this, void 0, void 0, function () {
            var tm;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!file)
                            return [2 /*return*/, null];
                        tm = Date.now();
                        return [4 /*yield*/, this.firestorageService.uploadFile('threads', file, tm)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    __decorate([
        (0, common_1.Get)(),
        (0, swagger_1.ApiOperation)({ summary: 'Get all threads' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return all threads.', type: response_pagination_dto_1.PaginationResponseDto }),
        __param(0, (0, common_1.Req)()),
        __param(1, (0, common_1.Query)('page')),
        __param(2, (0, common_1.Query)('per_page')),
        __param(3, (0, common_1.Query)('showUnpublished', common_1.ParseBoolPipe))
    ], ThreadController.prototype, "getAllThreads");
    __decorate([
        (0, common_1.Get)('user'),
        (0, swagger_1.ApiOperation)({ summary: 'Get all threads' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return all threads.', type: response_pagination_dto_1.PaginationResponseDto }),
        __param(0, (0, common_1.Query)('page')),
        __param(1, (0, common_1.Query)('per_page')),
        __param(2, (0, common_1.Req)())
    ], ThreadController.prototype, "getAllThreadsForUser");
    __decorate([
        (0, common_1.Get)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Get a thread by id' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return a thread.', type: thread_response_dto_1.ThreadResponseDto }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Thread not found.' }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], ThreadController.prototype, "getThreadById");
    __decorate([
        (0, common_1.Post)('create'),
        (0, swagger_1.ApiBearerAuth)(),
        (0, swagger_1.ApiOperation)({ summary: 'Create a new thread' }),
        (0, swagger_1.ApiResponse)({ status: 201, description: 'The thread has been successfully created.', type: thread_response_dto_1.ThreadResponseDto }),
        (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image')),
        __param(0, (0, common_1.Body)()),
        __param(1, (0, common_1.Req)()),
        __param(2, (0, common_1.UploadedFile)())
    ], ThreadController.prototype, "createThread");
    __decorate([
        (0, common_1.Put)(':id'),
        (0, swagger_1.ApiBearerAuth)(),
        (0, swagger_1.ApiOperation)({ summary: 'Update a thread' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'The thread has been successfully updated.', type: thread_response_dto_1.ThreadResponseDto }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Thread not found.' }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
        __param(1, (0, common_1.Body)())
    ], ThreadController.prototype, "updateThread");
    __decorate([
        (0, common_1.Put)(':id/toggle-publish'),
        (0, swagger_1.ApiBearerAuth)(),
        (0, swagger_1.ApiOperation)({ summary: 'Toggle publish status of a thread' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'The thread publish status has been successfully toggled.', type: thread_response_dto_1.ThreadResponseDto }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Thread not found.' }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], ThreadController.prototype, "toggleThreadPublishStatus");
    __decorate([
        (0, common_1.Delete)(':id'),
        (0, swagger_1.ApiBearerAuth)(),
        (0, swagger_1.ApiOperation)({ summary: 'Delete a thread' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'The thread has been successfully deleted.' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Thread not found.' }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], ThreadController.prototype, "deleteThread");
    ThreadController = __decorate([
        (0, swagger_1.ApiTags)('Threads'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Controller)('threads')
    ], ThreadController);
    return ThreadController;
}());
exports.ThreadController = ThreadController;
