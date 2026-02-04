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
exports.UserInteractionsController = void 0;
var common_1 = require("@nestjs/common");
var jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
var user_interactions_dto_1 = require("./dto/user-interactions.dto");
var swagger_1 = require("@nestjs/swagger");
var UserInteractionsController = /** @class */ (function () {
    function UserInteractionsController(userInteractionService) {
        this.userInteractionService = userInteractionService;
    }
    UserInteractionsController.prototype.createInteraction = function (createUserInteractionDto) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionService.createInteraction(createUserInteractionDto)];
            });
        });
    };
    UserInteractionsController.prototype.getUserInteractionsForPanel = function (page, limit, sortBy, order, email, contentType, interactionType, startDate, endDate) {
        if (page === void 0) { page = 1; }
        if (limit === void 0) { limit = 10; }
        if (sortBy === void 0) { sortBy = 'created_at'; }
        if (order === void 0) { order = 'ASC'; }
        return __awaiter(this, void 0, void 0, function () {
            var filters;
            return __generator(this, function (_a) {
                filters = { email: email, contentType: contentType, interactionType: interactionType, startDate: startDate, endDate: endDate };
                return [2 /*return*/, this.userInteractionService.listUserInteractionsForPanel(page, limit, sortBy, order, filters)];
            });
        });
    };
    UserInteractionsController.prototype.getAllUserInteractionsForExport = function (email, contentType, interactionType, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            var filters;
            return __generator(this, function (_a) {
                filters = { email: email, contentType: contentType, interactionType: interactionType, startDate: startDate, endDate: endDate };
                return [2 /*return*/, this.userInteractionService.getAllUserInteractionsForExport(filters)];
            });
        });
    };
    UserInteractionsController.prototype.getInteraction = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionService.getInteractionById(id)];
            });
        });
    };
    UserInteractionsController.prototype.getUserInteractions = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionService.getUserInteractions(userId)];
            });
        });
    };
    UserInteractionsController.prototype.getContentInteractions = function (contentType, contentId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionService.getContentInteractions(contentType, contentId)];
            });
        });
    };
    UserInteractionsController.prototype.deleteInteraction = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionService.deleteInteraction(id)];
            });
        });
    };
    UserInteractionsController.prototype.getInteractionCount = function (contentType) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionService.getInteractionCountByContentType(contentType)];
            });
        });
    };
    UserInteractionsController.prototype.getMostInteracted = function (contentType, limit) {
        if (limit === void 0) { limit = 10; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionService.getMostInteractedContent(contentType, limit)];
            });
        });
    };
    UserInteractionsController.prototype.recordInteraction = function (createUserInteractionDto, req) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                createUserInteractionDto.user_id = req.user.userId;
                return [2 /*return*/, this.userInteractionService.recordInteraction(createUserInteractionDto.user_id, createUserInteractionDto.content_type, createUserInteractionDto.content_id, createUserInteractionDto.interaction_type, createUserInteractionDto.section_name)];
            });
        });
    };
    __decorate([
        (0, common_1.Post)('create'),
        (0, swagger_1.ApiOperation)({ summary: 'Create a new user interaction' }),
        (0, swagger_1.ApiResponse)({ status: 201, description: 'The interaction has been successfully created.', type: user_interactions_dto_1.UserInteractionResponseDto }),
        __param(0, (0, common_1.Body)())
    ], UserInteractionsController.prototype, "createInteraction");
    __decorate([
        (0, common_1.Get)('panel'),
        (0, swagger_1.ApiOperation)({ summary: 'Get user interactions for panel' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return user interactions for panel view.' }),
        __param(0, (0, common_1.Query)('page')),
        __param(1, (0, common_1.Query)('limit')),
        __param(2, (0, common_1.Query)('sortBy')),
        __param(3, (0, common_1.Query)('order')),
        __param(4, (0, common_1.Query)('email')),
        __param(5, (0, common_1.Query)('contentType')),
        __param(6, (0, common_1.Query)('interactionType')),
        __param(7, (0, common_1.Query)('startDate')),
        __param(8, (0, common_1.Query)('endDate'))
    ], UserInteractionsController.prototype, "getUserInteractionsForPanel");
    __decorate([
        (0, common_1.Get)('export'),
        (0, swagger_1.ApiOperation)({ summary: 'Get all user interactions for export' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return all user interactions for export.' }),
        __param(0, (0, common_1.Query)('email')),
        __param(1, (0, common_1.Query)('contentType')),
        __param(2, (0, common_1.Query)('interactionType')),
        __param(3, (0, common_1.Query)('startDate')),
        __param(4, (0, common_1.Query)('endDate'))
    ], UserInteractionsController.prototype, "getAllUserInteractionsForExport");
    __decorate([
        (0, common_1.Get)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Get a user interaction by id' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return the user interaction.', type: user_interactions_dto_1.UserInteractionResponseDto }),
        __param(0, (0, common_1.Param)('id'))
    ], UserInteractionsController.prototype, "getInteraction");
    __decorate([
        (0, common_1.Get)('user/:userId'),
        __param(0, (0, common_1.Param)('userId'))
    ], UserInteractionsController.prototype, "getUserInteractions");
    __decorate([
        (0, common_1.Get)('content/:contentType/:contentId'),
        __param(0, (0, common_1.Param)('contentType')),
        __param(1, (0, common_1.Param)('contentId'))
    ], UserInteractionsController.prototype, "getContentInteractions");
    __decorate([
        (0, common_1.Delete)(':id'),
        __param(0, (0, common_1.Param)('id'))
    ], UserInteractionsController.prototype, "deleteInteraction");
    __decorate([
        (0, common_1.Get)('count/:contentType'),
        __param(0, (0, common_1.Param)('contentType'))
    ], UserInteractionsController.prototype, "getInteractionCount");
    __decorate([
        (0, common_1.Get)('most-interacted/:contentType'),
        __param(0, (0, common_1.Param)('contentType')),
        __param(1, (0, common_1.Query)('limit'))
    ], UserInteractionsController.prototype, "getMostInteracted");
    __decorate([
        (0, common_1.Post)('record'),
        (0, swagger_1.ApiOperation)({ summary: 'Record a new user interaction' }),
        (0, swagger_1.ApiResponse)({ status: 201, description: 'The interaction has been successfully recorded.', type: user_interactions_dto_1.UserInteractionResponseDto }),
        __param(0, (0, common_1.Body)()),
        __param(1, (0, common_1.Req)())
    ], UserInteractionsController.prototype, "recordInteraction");
    UserInteractionsController = __decorate([
        (0, swagger_1.ApiTags)('User Interactions'),
        (0, common_1.Controller)('user-interactions'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard)
    ], UserInteractionsController);
    return UserInteractionsController;
}());
exports.UserInteractionsController = UserInteractionsController;
