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
exports.ThreadService = void 0;
var common_1 = require("@nestjs/common");
var thread_response_dto_1 = require("./dto/thread-response.dto");
var class_transformer_1 = require("class-transformer");
var ThreadService = /** @class */ (function () {
    function ThreadService(threadRepository, careerRespository, userRepository, imageRepository) {
        this.threadRepository = threadRepository;
        this.careerRespository = careerRespository;
        this.userRepository = userRepository;
        this.imageRepository = imageRepository;
        this.logger = new common_1.Logger(ThreadService_1.name);
    }
    ThreadService_1 = ThreadService;
    ThreadService.prototype.logInfo = function (method, message, data) {
        this.logger.log("[".concat(method, "] ").concat(message), data);
    };
    ThreadService.prototype.logError = function (method, message, error, data) {
        this.logger.error("[".concat(method, "] ").concat(message), error, data);
    };
    ThreadService.prototype.getAllThreads = function (page, per_page, showUnpublished, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var result, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.threadRepository.getAllThreads(page, per_page, showUnpublished, faculty_id)];
                    case 1:
                        result = _a.sent();
                        this.logInfo('getAllThreads', "Threads retrieved successfully", result);
                        return [2 /*return*/, result];
                    case 2:
                        error_1 = _a.sent();
                        this.logError('getAllThreads', 'Error retrieving threads', error_1);
                        throw error_1;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    ThreadService.prototype.getAllThreadsForUser = function (page, per_page, user_id) {
        return __awaiter(this, void 0, void 0, function () {
            var carrer_id, career, result, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 4, , 5]);
                        return [4 /*yield*/, this.getCareerUser(user_id)];
                    case 1:
                        carrer_id = _a.sent();
                        if (!carrer_id) {
                            throw new common_1.NotFoundException('Invalid career user');
                        }
                        return [4 /*yield*/, this.careerRespository.getById(carrer_id)];
                    case 2:
                        career = _a.sent();
                        return [4 /*yield*/, this.threadRepository.getAllThreadsForUser(page, per_page, carrer_id, career.faculty_id)];
                    case 3:
                        result = _a.sent();
                        this.logInfo('getAllThreadsForUser', "Threads retrieved successfully for user: ".concat(user_id), result);
                        return [2 /*return*/, result];
                    case 4:
                        error_2 = _a.sent();
                        this.logError('getAllThreadsForUser', "Error retrieving threads for user: ".concat(user_id), error_2);
                        throw error_2;
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    ThreadService.prototype.getThreadById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var thread, error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.threadRepository.getById(id)];
                    case 1:
                        thread = _a.sent();
                        this.logInfo('getThreadById', "Thread retrieved successfully: ".concat(id), thread);
                        return [2 /*return*/, this.toResponseDto(thread)];
                    case 2:
                        error_3 = _a.sent();
                        this.logError('getThreadById', "Error retrieving thread: ".concat(id), error_3);
                        throw error_3;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    ThreadService.prototype.createThread = function (threadData, image) {
        return __awaiter(this, void 0, void 0, function () {
            var career, _a, newThread, error_4;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 9, , 10]);
                        if (!threadData.career_id) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.careerRespository.getById(threadData.career_id)];
                    case 1:
                        _b.sent();
                        return [3 /*break*/, 4];
                    case 2: return [4 /*yield*/, this.getCareerUser(threadData.user_id)];
                    case 3:
                        career = _b.sent();
                        threadData.career_id = career;
                        _b.label = 4;
                    case 4:
                        if (!image) return [3 /*break*/, 6];
                        _a = threadData;
                        return [4 /*yield*/, this.imageRepository.create(image)];
                    case 5:
                        _a.image_id = (_b.sent()).id;
                        return [3 /*break*/, 7];
                    case 6:
                        threadData.image_id = null;
                        _b.label = 7;
                    case 7: return [4 /*yield*/, this.threadRepository.create(threadData)];
                    case 8:
                        newThread = _b.sent();
                        this.logInfo('createThread', 'Thread created successfully', newThread);
                        return [2 /*return*/, this.toResponseDto(newThread)];
                    case 9:
                        error_4 = _b.sent();
                        this.logError('createThread', 'Error creating thread', error_4, threadData);
                        throw error_4;
                    case 10: return [2 /*return*/];
                }
            });
        });
    };
    ThreadService.prototype.updateThread = function (id, threadData) {
        return __awaiter(this, void 0, void 0, function () {
            var updatedThread, error_5;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.threadRepository.update(id, threadData)];
                    case 1:
                        updatedThread = _a.sent();
                        this.logInfo('updateThread', "Thread updated successfully: ".concat(id), updatedThread);
                        return [2 /*return*/, this.toResponseDto(updatedThread)];
                    case 2:
                        error_5 = _a.sent();
                        this.logError('updateThread', "Error updating thread: ".concat(id), error_5, threadData);
                        throw error_5;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    ThreadService.prototype.toggleThreadPublishStatus = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var thread, updatedThread, error_6;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        return [4 /*yield*/, this.threadRepository.getById(id)];
                    case 1:
                        thread = _a.sent();
                        if (!thread) {
                            throw new Error('Thread not found');
                        }
                        thread.is_published = !thread.is_published;
                        return [4 /*yield*/, this.threadRepository.update(id, thread)];
                    case 2:
                        updatedThread = _a.sent();
                        this.logInfo('toggleThreadPublishStatus', "Thread publish status toggled: ".concat(id), updatedThread);
                        return [2 /*return*/, this.toResponseDto(updatedThread)];
                    case 3:
                        error_6 = _a.sent();
                        this.logError('toggleThreadPublishStatus', "Error toggling thread publish status: ".concat(id), error_6);
                        throw error_6;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    ThreadService.prototype.deleteThread = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var deletedThread, error_7;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.threadRepository["delete"](id)];
                    case 1:
                        deletedThread = _a.sent();
                        this.logInfo('deleteThread', "Thread deleted successfully: ".concat(id), deletedThread);
                        return [2 /*return*/, deletedThread];
                    case 2:
                        error_7 = _a.sent();
                        this.logError('deleteThread', "Error deleting thread: ".concat(id), error_7);
                        throw error_7;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    ThreadService.prototype.toResponseDto = function (thread) {
        return (0, class_transformer_1.plainToClass)(thread_response_dto_1.ThreadResponseDto, thread, { excludeExtraneousValues: true });
    };
    ThreadService.prototype.getCareerUser = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var data, careerId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.findById(userId)];
                    case 1:
                        data = _a.sent();
                        careerId = data.career_id;
                        if (data.userRole[0] && data.userRole[0].role_id !== 2) {
                            return [2 /*return*/, null];
                        }
                        return [2 /*return*/, careerId];
                }
            });
        });
    };
    var ThreadService_1;
    ThreadService = ThreadService_1 = __decorate([
        (0, common_1.Injectable)()
    ], ThreadService);
    return ThreadService;
}());
exports.ThreadService = ThreadService;
