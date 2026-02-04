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
exports.ModalService = void 0;
var common_1 = require("@nestjs/common");
var modal_response_dto_1 = require("./dto/modal-response.dto");
var class_transformer_1 = require("class-transformer");
var ModalService = /** @class */ (function () {
    function ModalService(modalRepository, userModalInteractionRepository, imageRepository, userRepository, careerRepository) {
        this.modalRepository = modalRepository;
        this.userModalInteractionRepository = userModalInteractionRepository;
        this.imageRepository = imageRepository;
        this.userRepository = userRepository;
        this.careerRepository = careerRepository;
        this.logger = new common_1.Logger(ModalService_1.name);
    }
    ModalService_1 = ModalService;
    ModalService.prototype.findAll = function (faculty_id) {
        return this.modalRepository.findAll(faculty_id);
    };
    ModalService.prototype.findOne = function (id) {
        return this.modalRepository.findOne(id);
    };
    ModalService.prototype.create = function (createModalDto, image) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, careerId, createdModal;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        this.logger.log("Creating modal with payload: ".concat(JSON.stringify(createModalDto)));
                        if (!image) return [3 /*break*/, 2];
                        _a = createModalDto;
                        return [4 /*yield*/, this.imageRepository.create(image)];
                    case 1:
                        _a.image_id = (_b.sent()).id;
                        this.logger.log("Image provided: ".concat(JSON.stringify(image)));
                        return [3 /*break*/, 3];
                    case 2:
                        createModalDto.image_id = null;
                        _b.label = 3;
                    case 3:
                        if (createModalDto.career_id !== undefined && createModalDto.career_id) {
                            careerId = Number(createModalDto.career_id);
                            createModalDto.career_id = !isNaN(careerId) ? careerId : null;
                        }
                        else {
                            createModalDto.career_id = null;
                        }
                        createModalDto.is_active = createModalDto.is_active && createModalDto.is_active === "true";
                        return [4 /*yield*/, this.modalRepository.create(createModalDto)];
                    case 4:
                        createdModal = _b.sent();
                        this.logger.log("Modal created with id: ".concat(createdModal.id));
                        return [2 /*return*/, this.toResponseDto(createdModal)];
                }
            });
        });
    };
    ModalService.prototype.update = function (id, updateModalDto, image) {
        return __awaiter(this, void 0, void 0, function () {
            var modal, _a, careerId, updatedModal;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        this.logger.log("Updating modal with id: ".concat(id));
                        this.logger.log("Update payload: ".concat(JSON.stringify(updateModalDto)));
                        if (image) {
                            this.logger.log("Image provided: ".concat(JSON.stringify(image)));
                        }
                        return [4 /*yield*/, this.modalRepository.findOne(id)];
                    case 1:
                        modal = _b.sent();
                        if (!image) return [3 /*break*/, 3];
                        _a = updateModalDto;
                        return [4 /*yield*/, this.imageRepository.create(image)];
                    case 2:
                        _a.image_id = (_b.sent()).id;
                        _b.label = 3;
                    case 3:
                        if (updateModalDto.career_id !== undefined && updateModalDto.career_id) {
                            careerId = Number(updateModalDto.career_id);
                            updateModalDto.career_id = !isNaN(careerId) ? careerId : null;
                        }
                        else {
                            updateModalDto.career_id = null;
                        }
                        updateModalDto.is_active = updateModalDto.is_active && updateModalDto.is_active === "true";
                        Object.assign(modal, updateModalDto);
                        return [4 /*yield*/, this.modalRepository.update(id, modal)];
                    case 4:
                        updatedModal = _b.sent();
                        this.logger.log("Modal updated successfully");
                        return [2 /*return*/, this.toResponseDto(updatedModal)];
                }
            });
        });
    };
    ModalService.prototype.remove = function (id) {
        return this.modalRepository["delete"](id);
    };
    ModalService.prototype.getActiveModalsForUser = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var careerId, career, activeModals, filteredModals, _i, activeModals_1, modal_1, interaction, modal;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getCareerUser(userId)];
                    case 1:
                        careerId = _a.sent();
                        return [4 /*yield*/, this.careerRepository.getById(careerId)];
                    case 2:
                        career = _a.sent();
                        return [4 /*yield*/, this.modalRepository.getActiveModals(careerId, career.faculty_id)];
                    case 3:
                        activeModals = _a.sent();
                        filteredModals = [];
                        _i = 0, activeModals_1 = activeModals;
                        _a.label = 4;
                    case 4:
                        if (!(_i < activeModals_1.length)) return [3 /*break*/, 7];
                        modal_1 = activeModals_1[_i];
                        return [4 /*yield*/, this.userModalInteractionRepository.findByUserAndModal(userId, modal_1.id)];
                    case 5:
                        interaction = _a.sent();
                        if (!interaction || this.shouldShowModal(modal_1, interaction)) {
                            filteredModals.push(modal_1);
                            return [3 /*break*/, 7];
                        }
                        _a.label = 6;
                    case 6:
                        _i++;
                        return [3 /*break*/, 4];
                    case 7:
                        modal = null;
                        if (filteredModals.length > 0) {
                            modal = filteredModals[0];
                        }
                        return [2 /*return*/, this.toResponseDto(modal)];
                }
            });
        });
    };
    ModalService.prototype.shouldShowModal = function (modal, interaction) {
        if (!interaction)
            return true;
        var now = new Date();
        var lastViewed = new Date(interaction.last_viewed);
        switch (modal.display_frequency) {
            case 0: // always show
                return true;
            case 1: // once per day
                return this.isDifferentDay(now, lastViewed);
            case 2: // once per week
                return this.isAtLeastOneWeekApart(now, lastViewed);
            case 3: // once per month
                return this.isDifferentMonth(now, lastViewed);
            default:
                return false;
        }
    };
    ModalService.prototype.isDifferentDay = function (date1, date2) {
        return date1.getDate() !== date2.getDate() ||
            date1.getMonth() !== date2.getMonth() ||
            date1.getFullYear() !== date2.getFullYear();
    };
    ModalService.prototype.isAtLeastOneWeekApart = function (date1, date2) {
        var oneWeekInMilliseconds = 7 * 24 * 60 * 60 * 1000;
        var timeDifference = Math.abs(date1.getTime() - date2.getTime());
        return timeDifference >= oneWeekInMilliseconds;
    };
    ModalService.prototype.isDifferentMonth = function (date1, date2) {
        return date1.getMonth() !== date2.getMonth() ||
            date1.getFullYear() !== date2.getFullYear();
    };
    ModalService.prototype.getCareerUser = function (userId) {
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
    ModalService.prototype.toResponseDto = function (modal) {
        return (0, class_transformer_1.plainToClass)(modal_response_dto_1.ModalDto, modal, { excludeExtraneousValues: true });
    };
    var ModalService_1;
    ModalService = ModalService_1 = __decorate([
        (0, common_1.Injectable)()
    ], ModalService);
    return ModalService;
}());
exports.ModalService = ModalService;
