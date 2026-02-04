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
exports.ActionController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var action_response_dto_1 = require("./dto/action-response.dto");
var ActionType_enum_1 = require("../actionType/ActionType.enum");
var ActionController = /** @class */ (function () {
    function ActionController(actionService) {
        this.actionService = actionService;
    }
    ActionController.prototype.createAction = function (actionTypeId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.actionService.createAction(+actionTypeId)];
            });
        });
    };
    ActionController.prototype.getAllActions = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.actionService.getAllActions()];
            });
        });
    };
    ActionController.prototype.getActionById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.actionService.getActionById(id)];
            });
        });
    };
    ActionController.prototype.getActionByActionTypeId = function (actionTypeId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.actionService.getActionByActionTypeId(actionTypeId)];
            });
        });
    };
    ActionController.prototype.getActionByActionTypeName = function (actionTypeName) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.actionService.getActionByActionTypeName(actionTypeName)];
            });
        });
    };
    ActionController.prototype.deleteActionByActionTypeId = function (actionTypeId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.actionService.deleteActionByActionTypeId(actionTypeId)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    __decorate([
        (0, common_1.Post)('create/:actionTypeId'),
        (0, swagger_1.ApiOperation)({ summary: 'Create a new action' }),
        (0, swagger_1.ApiResponse)({ status: 201, description: 'The action has been successfully created.', type: action_response_dto_1.ActionResponseDto }),
        (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
        __param(0, (0, common_1.Param)('actionTypeId'))
    ], ActionController.prototype, "createAction");
    __decorate([
        (0, common_1.Get)('all'),
        (0, swagger_1.ApiOperation)({ summary: 'Get all actions' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return all actions.', type: [action_response_dto_1.ActionResponseDto] })
    ], ActionController.prototype, "getAllActions");
    __decorate([
        (0, common_1.Get)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Get an action by id' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return the action.', type: action_response_dto_1.ActionResponseDto }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Action not found.' }),
        __param(0, (0, common_1.Param)('id'))
    ], ActionController.prototype, "getActionById");
    __decorate([
        (0, common_1.Get)('type/:actionTypeId'),
        (0, swagger_1.ApiOperation)({ summary: 'Get an action by action type id' }),
        (0, swagger_1.ApiParam)({ name: 'actionTypeId', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return the action.', type: action_response_dto_1.ActionResponseDto }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Action not found.' }),
        __param(0, (0, common_1.Param)('actionTypeId'))
    ], ActionController.prototype, "getActionByActionTypeId");
    __decorate([
        (0, common_1.Get)('type-name/:actionTypeName'),
        (0, swagger_1.ApiOperation)({ summary: 'Get an action by action type name' }),
        (0, swagger_1.ApiParam)({ name: 'actionTypeName', "enum": ActionType_enum_1.ActionTypeEnum }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return the action.', type: action_response_dto_1.ActionResponseDto }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Action not found.' }),
        __param(0, (0, common_1.Param)('actionTypeName'))
    ], ActionController.prototype, "getActionByActionTypeName");
    __decorate([
        (0, common_1.Delete)('type/:actionTypeId'),
        (0, swagger_1.ApiOperation)({ summary: 'Delete an action by action type id' }),
        (0, swagger_1.ApiParam)({ name: 'actionTypeId', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 204, description: 'The action has been successfully deleted.' }),
        (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
        __param(0, (0, common_1.Param)('actionTypeId'))
    ], ActionController.prototype, "deleteActionByActionTypeId");
    ActionController = __decorate([
        (0, swagger_1.ApiTags)('Actions'),
        (0, common_1.Controller)('actions')
    ], ActionController);
    return ActionController;
}());
exports.ActionController = ActionController;
