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
exports.ModalController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var modal_entity_1 = require("../../models/modal.entity");
var modal_response_dto_1 = require("./dto/modal-response.dto");
var jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
var platform_express_1 = require("@nestjs/platform-express");
var ModalController = /** @class */ (function () {
    function ModalController(modalService, firestorageService) {
        this.modalService = modalService;
        this.firestorageService = firestorageService;
    }
    ModalController.prototype.findAll = function (req) {
        return __awaiter(this, void 0, void 0, function () {
            var facultyId;
            return __generator(this, function (_a) {
                facultyId = req['facultyId'];
                return [2 /*return*/, this.modalService.findAll(facultyId)];
            });
        });
    };
    ModalController.prototype.findActiveModals = function (req) {
        return __awaiter(this, void 0, void 0, function () {
            var userId;
            return __generator(this, function (_a) {
                userId = req.user.userId;
                return [2 /*return*/, this.modalService.getActiveModalsForUser(+userId)];
            });
        });
    };
    ModalController.prototype.findOne = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.modalService.findOne(+id)];
            });
        });
    };
    ModalController.prototype.create = function (createModalDto, file, req) {
        return __awaiter(this, void 0, void 0, function () {
            var fileUploaded, facultyId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.uploadFile(file)];
                    case 1:
                        fileUploaded = _a.sent();
                        facultyId = req['facultyId'];
                        createModalDto.faculty_id = facultyId;
                        return [2 /*return*/, this.modalService.create(createModalDto, fileUploaded)];
                }
            });
        });
    };
    ModalController.prototype.update = function (id, updateModalDto, file) {
        return __awaiter(this, void 0, void 0, function () {
            var fileUploaded;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.uploadFile(file)];
                    case 1:
                        fileUploaded = _a.sent();
                        return [2 /*return*/, this.modalService.update(+id, updateModalDto, fileUploaded)];
                }
            });
        });
    };
    ModalController.prototype.remove = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.modalService.remove(+id)];
            });
        });
    };
    ModalController.prototype.uploadFile = function (file) {
        return __awaiter(this, void 0, void 0, function () {
            var tm;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!file)
                            return [2 /*return*/, null];
                        tm = Date.now();
                        return [4 /*yield*/, this.firestorageService.uploadFile('modals', file, tm)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    __decorate([
        (0, common_1.Get)('all'),
        (0, swagger_1.ApiOperation)({ summary: 'Get all modals' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return all modals.', type: [modal_entity_1.Modal] }),
        __param(0, (0, common_1.Req)())
    ], ModalController.prototype, "findAll");
    __decorate([
        (0, common_1.Get)('active'),
        (0, swagger_1.ApiOperation)({ summary: 'Get all active modals' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return active modal for user.', type: modal_response_dto_1.ModalDto }),
        __param(0, (0, common_1.Req)())
    ], ModalController.prototype, "findActiveModals");
    __decorate([
        (0, common_1.Get)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Get a modal by id' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return the modal.', type: modal_response_dto_1.ModalDto }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Modal not found.' }),
        __param(0, (0, common_1.Param)('id'))
    ], ModalController.prototype, "findOne");
    __decorate([
        (0, common_1.Post)('create'),
        (0, swagger_1.ApiOperation)({ summary: 'Create a new modal' }),
        (0, swagger_1.ApiBody)({ type: modal_response_dto_1.ModalDto }),
        (0, swagger_1.ApiResponse)({ status: 201, description: 'The modal has been successfully created.', type: modal_entity_1.Modal }),
        (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad Request.' }),
        (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image')),
        __param(0, (0, common_1.Body)()),
        __param(1, (0, common_1.UploadedFile)()),
        __param(2, (0, common_1.Req)())
    ], ModalController.prototype, "create");
    __decorate([
        (0, common_1.Put)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Update a modal' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiBody)({ type: modal_response_dto_1.ModalDto }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'The modal has been successfully updated.', type: modal_entity_1.Modal }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Modal not found.' }),
        (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image')),
        __param(0, (0, common_1.Param)('id')),
        __param(1, (0, common_1.Body)()),
        __param(2, (0, common_1.UploadedFile)())
    ], ModalController.prototype, "update");
    __decorate([
        (0, common_1.Delete)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Delete a modal' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'The modal has been successfully deleted.' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Modal not found.' }),
        __param(0, (0, common_1.Param)('id'))
    ], ModalController.prototype, "remove");
    ModalController = __decorate([
        (0, swagger_1.ApiTags)('Modals'),
        (0, common_1.Controller)('modals'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard)
    ], ModalController);
    return ModalController;
}());
exports.ModalController = ModalController;
