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
exports.FacultyChangeRequestService = void 0;
var common_1 = require("@nestjs/common");
var faculty_change_request_response_dto_1 = require("./dto/faculty-change-request-response.dto");
var status_enum_1 = require("./enum/status.enum");
var class_transformer_1 = require("class-transformer");
var FacultyChangeRequestService = /** @class */ (function () {
    function FacultyChangeRequestService(facultyChangeRequestRepository, userRepository, facultyRepository) {
        this.facultyChangeRequestRepository = facultyChangeRequestRepository;
        this.userRepository = userRepository;
        this.facultyRepository = facultyRepository;
    }
    FacultyChangeRequestService.prototype.create = function (userId, createFacultyChangeRequestDto) {
        return __awaiter(this, void 0, void 0, function () {
            var user, currentFaculty, requestedFaculty, existingPendingRequest, payload, facultyChangeRequest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.findById(userId)];
                    case 1:
                        user = _a.sent();
                        if (!user) {
                            throw new common_1.HttpException('User not found', common_1.HttpStatus.NOT_FOUND);
                        }
                        return [4 /*yield*/, this.facultyRepository.findOneById(createFacultyChangeRequestDto.current_faculty_id)];
                    case 2:
                        currentFaculty = _a.sent();
                        if (!currentFaculty) {
                            throw new common_1.HttpException('Current faculty not found', common_1.HttpStatus.NOT_FOUND);
                        }
                        return [4 /*yield*/, this.facultyRepository.findOneById(createFacultyChangeRequestDto.requested_faculty_id)];
                    case 3:
                        requestedFaculty = _a.sent();
                        if (!requestedFaculty) {
                            throw new common_1.HttpException('Requested faculty not found', common_1.HttpStatus.NOT_FOUND);
                        }
                        if (createFacultyChangeRequestDto.current_faculty_id ===
                            createFacultyChangeRequestDto.requested_faculty_id) {
                            throw new common_1.HttpException('Current and requested faculties cannot be the same', common_1.HttpStatus.BAD_REQUEST);
                        }
                        return [4 /*yield*/, this.facultyChangeRequestRepository.findPendingByUserId(userId)];
                    case 4:
                        existingPendingRequest = _a.sent();
                        if (existingPendingRequest) {
                            throw new common_1.HttpException('User already has a pending faculty change request', common_1.HttpStatus.CONFLICT);
                        }
                        payload = {
                            user_id: userId,
                            current_faculty_id: createFacultyChangeRequestDto.current_faculty_id,
                            requested_faculty_id: createFacultyChangeRequestDto.requested_faculty_id,
                            reason: createFacultyChangeRequestDto.reason,
                            status: status_enum_1.FacultyChangeRequestStatus.PENDING
                        };
                        return [4 /*yield*/, this.facultyChangeRequestRepository.create(payload)];
                    case 5:
                        facultyChangeRequest = _a.sent();
                        return [2 /*return*/, this.toResponseDto(facultyChangeRequest)];
                }
            });
        });
    };
    FacultyChangeRequestService.prototype.findAll = function (page, limit) {
        if (page === void 0) { page = 1; }
        if (limit === void 0) { limit = 10; }
        return __awaiter(this, void 0, void 0, function () {
            var _a, data, total;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestRepository.findAll(page, limit)];
                    case 1:
                        _a = _b.sent(), data = _a.data, total = _a.total;
                        return [2 /*return*/, {
                                data: data.map(function (request) { return _this.toResponseDto(request); }),
                                total: total,
                                page: page,
                                limit: limit
                            }];
                }
            });
        });
    };
    FacultyChangeRequestService.prototype.findById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var facultyChangeRequest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestRepository.findById(id)];
                    case 1:
                        facultyChangeRequest = _a.sent();
                        return [2 /*return*/, this.toResponseDto(facultyChangeRequest)];
                }
            });
        });
    };
    FacultyChangeRequestService.prototype.findByUserId = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var requests;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestRepository.findByUserId(userId)];
                    case 1:
                        requests = _a.sent();
                        return [2 /*return*/, requests.map(function (request) { return _this.toResponseDto(request); })];
                }
            });
        });
    };
    FacultyChangeRequestService.prototype.findByStatus = function (status) {
        return __awaiter(this, void 0, void 0, function () {
            var requests;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestRepository.findByStatus(status)];
                    case 1:
                        requests = _a.sent();
                        return [2 /*return*/, requests.map(function (request) { return _this.toResponseDto(request); })];
                }
            });
        });
    };
    FacultyChangeRequestService.prototype.update = function (id, updateFacultyChangeRequestDto) {
        return __awaiter(this, void 0, void 0, function () {
            var existingRequest, payload, updatedRequest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestRepository.findById(id)];
                    case 1:
                        existingRequest = _a.sent();
                        if (existingRequest.status !== status_enum_1.FacultyChangeRequestStatus.PENDING &&
                            updateFacultyChangeRequestDto.status) {
                            throw new common_1.HttpException('Cannot update status of a non-pending request', common_1.HttpStatus.BAD_REQUEST);
                        }
                        payload = {};
                        if (updateFacultyChangeRequestDto.status) {
                            payload.status = updateFacultyChangeRequestDto.status;
                        }
                        if (updateFacultyChangeRequestDto.reason !== undefined) {
                            payload.reason = updateFacultyChangeRequestDto.reason;
                        }
                        return [4 /*yield*/, this.facultyChangeRequestRepository.update(id, payload)];
                    case 2:
                        updatedRequest = _a.sent();
                        return [2 /*return*/, this.toResponseDto(updatedRequest)];
                }
            });
        });
    };
    FacultyChangeRequestService.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestRepository["delete"](id)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    FacultyChangeRequestService.prototype.approve = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var request, updatedRequest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestRepository.findById(id)];
                    case 1:
                        request = _a.sent();
                        if (request.status !== status_enum_1.FacultyChangeRequestStatus.PENDING) {
                            throw new common_1.HttpException('Only pending requests can be approved', common_1.HttpStatus.BAD_REQUEST);
                        }
                        return [4 /*yield*/, this.facultyChangeRequestRepository.update(id, { status: status_enum_1.FacultyChangeRequestStatus.APPROVED })];
                    case 2:
                        updatedRequest = _a.sent();
                        return [2 /*return*/, this.toResponseDto(updatedRequest)];
                }
            });
        });
    };
    FacultyChangeRequestService.prototype.reject = function (id, reason) {
        return __awaiter(this, void 0, void 0, function () {
            var request, updatedRequest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestRepository.findById(id)];
                    case 1:
                        request = _a.sent();
                        if (request.status !== status_enum_1.FacultyChangeRequestStatus.PENDING) {
                            throw new common_1.HttpException('Only pending requests can be rejected', common_1.HttpStatus.BAD_REQUEST);
                        }
                        return [4 /*yield*/, this.facultyChangeRequestRepository.update(id, {
                                status: status_enum_1.FacultyChangeRequestStatus.REJECTED,
                                reason: reason || request.reason
                            })];
                    case 2:
                        updatedRequest = _a.sent();
                        return [2 /*return*/, this.toResponseDto(updatedRequest)];
                }
            });
        });
    };
    FacultyChangeRequestService.prototype.cancel = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var request, updatedRequest;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestRepository.findById(id)];
                    case 1:
                        request = _a.sent();
                        if (request.status !== status_enum_1.FacultyChangeRequestStatus.PENDING) {
                            throw new common_1.HttpException('Only pending requests can be cancelled', common_1.HttpStatus.BAD_REQUEST);
                        }
                        return [4 /*yield*/, this.facultyChangeRequestRepository.update(id, { status: status_enum_1.FacultyChangeRequestStatus.CANCELLED })];
                    case 2:
                        updatedRequest = _a.sent();
                        return [2 /*return*/, this.toResponseDto(updatedRequest)];
                }
            });
        });
    };
    FacultyChangeRequestService.prototype.toResponseDto = function (facultyChangeRequest) {
        return (0, class_transformer_1.plainToClass)(faculty_change_request_response_dto_1.FacultyChangeRequestResponseDto, facultyChangeRequest, { excludeExtraneousValues: true });
    };
    FacultyChangeRequestService = __decorate([
        (0, common_1.Injectable)()
    ], FacultyChangeRequestService);
    return FacultyChangeRequestService;
}());
exports.FacultyChangeRequestService = FacultyChangeRequestService;
