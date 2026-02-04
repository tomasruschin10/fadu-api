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
exports.UserActionController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var userAction_dto_1 = require("./dto/userAction.dto");
var UserActionController = /** @class */ (function () {
    function UserActionController(userActionService) {
        this.userActionService = userActionService;
    }
    UserActionController.prototype.create = function (createUserActionDto) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userActionService.create(createUserActionDto)];
            });
        });
    };
    UserActionController.prototype.findAll = function (req, page, limit, startDate, endDate) {
        if (page === void 0) { page = 1; }
        if (limit === void 0) { limit = 10; }
        return __awaiter(this, void 0, void 0, function () {
            var faculty_id;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        faculty_id = req['facultyId'];
                        return [4 /*yield*/, this.userActionService.findAll(+page, +limit, faculty_id || null, startDate, endDate)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserActionController.prototype.findForExport = function (req, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            var faculty_id;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        faculty_id = req['facultyId'];
                        return [4 /*yield*/, this.userActionService.findForExport(faculty_id, startDate, endDate)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserActionController.prototype.findOne = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userActionService.findOne(id)];
            });
        });
    };
    UserActionController.prototype.update = function (id, updateUserActionDto) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userActionService.update(id, updateUserActionDto)];
            });
        });
    };
    UserActionController.prototype.remove = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userActionService.remove(id)];
            });
        });
    };
    UserActionController.prototype.findByUserId = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userActionService.findByUserId(userId)];
            });
        });
    };
    UserActionController.prototype.findByActionId = function (actionId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userActionService.findByActionId(actionId)];
            });
        });
    };
    UserActionController.prototype.getTotalPointsForUser = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userActionService.getTotalPointsForUser(userId)];
            });
        });
    };
    __decorate([
        (0, common_1.Post)(),
        (0, swagger_1.ApiOperation)({ summary: 'Create a new user action' }),
        (0, swagger_1.ApiResponse)({ status: 201, description: 'The user action has been successfully created.', type: userAction_dto_1.UserActionResponseDto }),
        (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
        __param(0, (0, common_1.Body)())
    ], UserActionController.prototype, "create");
    __decorate([
        (0, common_1.Get)('all'),
        (0, swagger_1.ApiOperation)({ summary: 'Get all user actions' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return all user actions.', type: [userAction_dto_1.UserActionResponseDto] }),
        __param(0, (0, common_1.Req)()),
        __param(1, (0, common_1.Query)('page')),
        __param(2, (0, common_1.Query)('limit')),
        __param(3, (0, common_1.Query)('startDate')),
        __param(4, (0, common_1.Query)('endDate'))
    ], UserActionController.prototype, "findAll");
    __decorate([
        (0, common_1.Get)('all/export'),
        (0, swagger_1.ApiOperation)({ summary: 'Get all user actions' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return all user actions for export.', type: [userAction_dto_1.UserActionResponseDto] }),
        __param(0, (0, common_1.Req)()),
        __param(1, (0, common_1.Query)('startDate')),
        __param(2, (0, common_1.Query)('endDate'))
    ], UserActionController.prototype, "findForExport");
    __decorate([
        (0, common_1.Get)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Get a user action by id' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return the user action.', type: userAction_dto_1.UserActionResponseDto }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'User action not found.' }),
        __param(0, (0, common_1.Param)('id'))
    ], UserActionController.prototype, "findOne");
    __decorate([
        (0, common_1.Put)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Update a user action' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'The user action has been successfully updated.', type: userAction_dto_1.UserActionResponseDto }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'User action not found.' }),
        __param(0, (0, common_1.Param)('id')),
        __param(1, (0, common_1.Body)())
    ], UserActionController.prototype, "update");
    __decorate([
        (0, common_1.Delete)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Delete a user action' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 204, description: 'The user action has been successfully deleted.' }),
        (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
        __param(0, (0, common_1.Param)('id'))
    ], UserActionController.prototype, "remove");
    __decorate([
        (0, common_1.Get)('user/:userId'),
        (0, swagger_1.ApiOperation)({ summary: 'Get all actions for a specific user' }),
        (0, swagger_1.ApiParam)({ name: 'userId', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return all actions for the user.', type: [userAction_dto_1.UserActionResponseDto] }),
        __param(0, (0, common_1.Param)('userId'))
    ], UserActionController.prototype, "findByUserId");
    __decorate([
        (0, common_1.Get)('action/:actionId'),
        (0, swagger_1.ApiOperation)({ summary: 'Get all user actions for a specific action' }),
        (0, swagger_1.ApiParam)({ name: 'actionId', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return all user actions for the action.', type: [userAction_dto_1.UserActionResponseDto] }),
        __param(0, (0, common_1.Param)('actionId'))
    ], UserActionController.prototype, "findByActionId");
    __decorate([
        (0, common_1.Get)('points/:userId'),
        (0, swagger_1.ApiOperation)({ summary: 'Get total points for a user' }),
        (0, swagger_1.ApiParam)({ name: 'userId', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return the total points for the user.', type: Number }),
        __param(0, (0, common_1.Param)('userId'))
    ], UserActionController.prototype, "getTotalPointsForUser");
    UserActionController = __decorate([
        (0, swagger_1.ApiTags)('User Actions'),
        (0, common_1.Controller)('user-actions')
    ], UserActionController);
    return UserActionController;
}());
exports.UserActionController = UserActionController;
