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
exports.FacultyChangeRequestController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
var current_user_decorator_1 = require("@/decorators/current-user.decorator");
var faculty_change_request_response_dto_1 = require("./dto/faculty-change-request-response.dto");
var FacultyChangeRequestController = /** @class */ (function () {
    function FacultyChangeRequestController(facultyChangeRequestService) {
        this.facultyChangeRequestService = facultyChangeRequestService;
    }
    FacultyChangeRequestController.prototype.create = function (user, createFacultyChangeRequestDto) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestService.create(user.id, createFacultyChangeRequestDto)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    FacultyChangeRequestController.prototype.findAll = function (page, limit) {
        if (page === void 0) { page = 1; }
        if (limit === void 0) { limit = 10; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestService.findAll(page, limit)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    FacultyChangeRequestController.prototype.findByUserId = function (user) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestService.findByUserId(user.id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    FacultyChangeRequestController.prototype.findByStatus = function (status) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestService.findByStatus(status)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    FacultyChangeRequestController.prototype.findById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestService.findById(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    FacultyChangeRequestController.prototype.update = function (id, updateFacultyChangeRequestDto) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestService.update(id, updateFacultyChangeRequestDto)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    FacultyChangeRequestController.prototype.approve = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestService.approve(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    FacultyChangeRequestController.prototype.reject = function (id, reason) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestService.reject(id, reason)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    FacultyChangeRequestController.prototype.cancel = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestService.cancel(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    FacultyChangeRequestController.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.facultyChangeRequestService["delete"](id)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    __decorate([
        (0, common_1.Post)('create'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, swagger_1.ApiBearerAuth)(),
        (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
        (0, swagger_1.ApiOperation)({
            summary: 'Create a new faculty change request',
            description: 'Allows a user to request a faculty change'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.CREATED,
            description: 'Faculty change request created successfully',
            type: faculty_change_request_response_dto_1.FacultyChangeRequestResponseDto
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.NOT_FOUND,
            description: 'User or faculty not found'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.BAD_REQUEST,
            description: 'Current and requested faculties cannot be the same'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.CONFLICT,
            description: 'User already has a pending faculty change request'
        }),
        __param(0, (0, current_user_decorator_1.CurrentUser)()),
        __param(1, (0, common_1.Body)())
    ], FacultyChangeRequestController.prototype, "create");
    __decorate([
        (0, common_1.Get)(),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, swagger_1.ApiBearerAuth)(),
        (0, swagger_1.ApiOperation)({
            summary: 'Get all faculty change requests',
            description: 'Retrieve all faculty change requests with pagination'
        }),
        (0, swagger_1.ApiQuery)({
            name: 'page',
            required: false,
            type: Number,
            description: 'Page number (default: 1)'
        }),
        (0, swagger_1.ApiQuery)({
            name: 'limit',
            required: false,
            type: Number,
            description: 'Items per page (default: 10)'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.OK,
            description: 'Faculty change requests retrieved successfully',
            type: [faculty_change_request_response_dto_1.FacultyChangeRequestResponseDto]
        }),
        __param(0, (0, common_1.Query)('page', new common_1.ParseIntPipe())),
        __param(1, (0, common_1.Query)('limit', new common_1.ParseIntPipe()))
    ], FacultyChangeRequestController.prototype, "findAll");
    __decorate([
        (0, common_1.Get)('by-user'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, swagger_1.ApiBearerAuth)(),
        (0, swagger_1.ApiOperation)({
            summary: 'Get faculty change requests by current user',
            description: 'Retrieve all faculty change requests for the current user'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.OK,
            description: 'User faculty change requests retrieved successfully',
            type: [faculty_change_request_response_dto_1.FacultyChangeRequestResponseDto]
        }),
        __param(0, (0, current_user_decorator_1.CurrentUser)())
    ], FacultyChangeRequestController.prototype, "findByUserId");
    __decorate([
        (0, common_1.Get)('by-status/:status'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, swagger_1.ApiBearerAuth)(),
        (0, swagger_1.ApiOperation)({
            summary: 'Get faculty change requests by status',
            description: 'Retrieve faculty change requests filtered by status'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.OK,
            description: 'Faculty change requests retrieved successfully',
            type: [faculty_change_request_response_dto_1.FacultyChangeRequestResponseDto]
        }),
        __param(0, (0, common_1.Param)('status'))
    ], FacultyChangeRequestController.prototype, "findByStatus");
    __decorate([
        (0, common_1.Get)(':id'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, swagger_1.ApiBearerAuth)(),
        (0, swagger_1.ApiOperation)({
            summary: 'Get a faculty change request by ID',
            description: 'Retrieve a specific faculty change request'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.OK,
            description: 'Faculty change request retrieved successfully',
            type: faculty_change_request_response_dto_1.FacultyChangeRequestResponseDto
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.NOT_FOUND,
            description: 'Faculty change request not found'
        }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], FacultyChangeRequestController.prototype, "findById");
    __decorate([
        (0, common_1.Patch)(':id'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, swagger_1.ApiBearerAuth)(),
        (0, swagger_1.ApiOperation)({
            summary: 'Update a faculty change request',
            description: 'Update status or reason of a faculty change request'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.OK,
            description: 'Faculty change request updated successfully',
            type: faculty_change_request_response_dto_1.FacultyChangeRequestResponseDto
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.NOT_FOUND,
            description: 'Faculty change request not found'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.BAD_REQUEST,
            description: 'Cannot update status of a non-pending request'
        }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
        __param(1, (0, common_1.Body)())
    ], FacultyChangeRequestController.prototype, "update");
    __decorate([
        (0, common_1.Post)(':id/approve'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, swagger_1.ApiBearerAuth)(),
        (0, common_1.HttpCode)(common_1.HttpStatus.OK),
        (0, swagger_1.ApiOperation)({
            summary: 'Approve a faculty change request',
            description: 'Change the status of a request to APPROVED'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.OK,
            description: 'Faculty change request approved successfully',
            type: faculty_change_request_response_dto_1.FacultyChangeRequestResponseDto
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.NOT_FOUND,
            description: 'Faculty change request not found'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.BAD_REQUEST,
            description: 'Only pending requests can be approved'
        }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], FacultyChangeRequestController.prototype, "approve");
    __decorate([
        (0, common_1.Post)(':id/reject'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, swagger_1.ApiBearerAuth)(),
        (0, common_1.HttpCode)(common_1.HttpStatus.OK),
        (0, swagger_1.ApiOperation)({
            summary: 'Reject a faculty change request',
            description: 'Change the status of a request to REJECTED'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.OK,
            description: 'Faculty change request rejected successfully',
            type: faculty_change_request_response_dto_1.FacultyChangeRequestResponseDto
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.NOT_FOUND,
            description: 'Faculty change request not found'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.BAD_REQUEST,
            description: 'Only pending requests can be rejected'
        }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
        __param(1, (0, common_1.Body)('reason'))
    ], FacultyChangeRequestController.prototype, "reject");
    __decorate([
        (0, common_1.Post)(':id/cancel'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, swagger_1.ApiBearerAuth)(),
        (0, common_1.HttpCode)(common_1.HttpStatus.OK),
        (0, swagger_1.ApiOperation)({
            summary: 'Cancel a faculty change request',
            description: 'Change the status of a request to CANCELLED'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.OK,
            description: 'Faculty change request cancelled successfully',
            type: faculty_change_request_response_dto_1.FacultyChangeRequestResponseDto
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.NOT_FOUND,
            description: 'Faculty change request not found'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.BAD_REQUEST,
            description: 'Only pending requests can be cancelled'
        }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], FacultyChangeRequestController.prototype, "cancel");
    __decorate([
        (0, common_1.Delete)(':id'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, swagger_1.ApiBearerAuth)(),
        (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
        (0, swagger_1.ApiOperation)({
            summary: 'Delete a faculty change request',
            description: 'Permanently delete a faculty change request'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.NO_CONTENT,
            description: 'Faculty change request deleted successfully'
        }),
        (0, swagger_1.ApiResponse)({
            status: common_1.HttpStatus.NOT_FOUND,
            description: 'Faculty change request not found'
        }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], FacultyChangeRequestController.prototype, "delete");
    FacultyChangeRequestController = __decorate([
        (0, swagger_1.ApiTags)('Faculty Change Requests'),
        (0, common_1.Controller)('faculty-change-requests')
    ], FacultyChangeRequestController);
    return FacultyChangeRequestController;
}());
exports.FacultyChangeRequestController = FacultyChangeRequestController;
