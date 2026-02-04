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
exports.PromotionService = void 0;
var common_1 = require("@nestjs/common");
var class_transformer_1 = require("class-transformer");
var promotion_dto_1 = require("./dto/promotion.dto");
var PromotionService = /** @class */ (function () {
    function PromotionService(promotionRepository, promotionInteractionRepository, imageRepository) {
        this.promotionRepository = promotionRepository;
        this.promotionInteractionRepository = promotionInteractionRepository;
        this.imageRepository = imageRepository;
    }
    PromotionService.prototype.create = function (promotionData, image) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, promotion;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!image) return [3 /*break*/, 2];
                        _a = promotionData;
                        return [4 /*yield*/, this.imageRepository.create(image)];
                    case 1:
                        _a.image_id = (_b.sent()).id;
                        return [3 /*break*/, 3];
                    case 2:
                        promotionData.image_id = null;
                        _b.label = 3;
                    case 3:
                        if (typeof promotionData.is_featured !== 'boolean') {
                            promotionData.is_featured = promotionData.is_featured === '1';
                        }
                        return [4 /*yield*/, this.promotionRepository.create(promotionData)];
                    case 4:
                        promotion = _b.sent();
                        return [2 /*return*/, this.toResponseDto(promotion)];
                }
            });
        });
    };
    PromotionService.prototype.getAll = function (faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var promotions;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.promotionRepository.findAll(faculty_id)];
                    case 1:
                        promotions = _a.sent();
                        return [2 /*return*/, promotions.map(function (promotion) { return _this.toResponseDto(promotion); })];
                }
            });
        });
    };
    PromotionService.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var promotion;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.promotionRepository.findById(id)];
                    case 1:
                        promotion = _a.sent();
                        if (!promotion) {
                            throw new common_1.HttpException('Promotion not found', common_1.HttpStatus.NOT_FOUND);
                        }
                        return [2 /*return*/, this.toResponseDto(promotion)];
                }
            });
        });
    };
    PromotionService.prototype.update = function (id, promotionData, image) {
        var _a;
        return __awaiter(this, void 0, void 0, function () {
            var promotion, newImage, updatedPromotion;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.promotionRepository.findById(id)];
                    case 1:
                        promotion = _b.sent();
                        if (!image) return [3 /*break*/, 6];
                        if (!promotion.image_id) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.imageRepository.update(promotion.image_id, image)];
                    case 2:
                        _b.sent();
                        promotionData.image_id = promotion.image_id;
                        return [3 /*break*/, 5];
                    case 3: return [4 /*yield*/, this.imageRepository.create(image)];
                    case 4:
                        newImage = _b.sent();
                        promotionData.image_id = newImage.id;
                        _b.label = 5;
                    case 5: return [3 /*break*/, 7];
                    case 6:
                        promotionData.image_id = (_a = promotion.image_id) !== null && _a !== void 0 ? _a : null;
                        _b.label = 7;
                    case 7:
                        if (typeof promotionData.is_featured !== 'boolean') {
                            promotionData.is_featured = promotionData.is_featured === '1';
                        }
                        Object.assign(promotion, promotionData);
                        return [4 /*yield*/, this.promotionRepository.update(id, promotion)];
                    case 8:
                        updatedPromotion = _b.sent();
                        return [2 /*return*/, this.toResponseDto(updatedPromotion)];
                }
            });
        });
    };
    PromotionService.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.promotionRepository["delete"](id)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PromotionService.prototype.getFeaturedPromotions = function () {
        return __awaiter(this, void 0, void 0, function () {
            var promotions;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.promotionRepository.findFeatured()];
                    case 1:
                        promotions = _a.sent();
                        return [2 /*return*/, promotions.map(function (promotion) { return _this.toResponseDto(promotion); })];
                }
            });
        });
    };
    PromotionService.prototype.getActivePromotions = function (faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var promotions;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.promotionRepository.findActive(faculty_id)];
                    case 1:
                        promotions = _a.sent();
                        return [2 /*return*/, promotions.map(function (promotion) { return _this.toResponseDto(promotion); })];
                }
            });
        });
    };
    PromotionService.prototype.addInteraction = function (userId, promotionId, interactionType) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.promotionInteractionRepository.create(userId, promotionId, interactionType)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PromotionService.prototype.getPromotionInteractions = function (promotionId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.promotionInteractionRepository.getInteractionsByPromotion(promotionId)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PromotionService.prototype.toResponseDto = function (promotion) {
        return (0, class_transformer_1.plainToClass)(promotion_dto_1.ResponsePromotionDto, promotion, { excludeExtraneousValues: true });
    };
    PromotionService = __decorate([
        (0, common_1.Injectable)()
    ], PromotionService);
    return PromotionService;
}());
exports.PromotionService = PromotionService;
