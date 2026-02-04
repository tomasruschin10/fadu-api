"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.UserInteractionService = void 0;
var common_1 = require("@nestjs/common");
var user_interactions_dto_1 = require("./dto/user-interactions.dto");
var class_transformer_1 = require("class-transformer");
var UserInteractionService = /** @class */ (function () {
    function UserInteractionService(userInteractionRepository) {
        this.userInteractionRepository = userInteractionRepository;
    }
    UserInteractionService.prototype.createInteraction = function (interactionData) {
        return __awaiter(this, void 0, void 0, function () {
            var interaction, content_id;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userInteractionRepository.create(interactionData)];
                    case 1:
                        interaction = _a.sent();
                        content_id = interaction.promotion_id || interaction.news_id || interaction.advertisement_id;
                        return [2 /*return*/, this.toResponseDto(interaction, content_id)];
                }
            });
        });
    };
    UserInteractionService.prototype.getInteractionById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var interaction, content_id;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userInteractionRepository.findById(id)];
                    case 1:
                        interaction = _a.sent();
                        if (!interaction) {
                            throw new common_1.NotFoundException("Interaction with ID ".concat(id, " not found"));
                        }
                        content_id = interaction.promotion_id || interaction.news_id || interaction.advertisement_id || interaction.modal_id;
                        return [2 /*return*/, this.toResponseDto(interaction, content_id)];
                }
            });
        });
    };
    UserInteractionService.prototype.getUserInteractions = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionRepository.findByUserId(userId)];
            });
        });
    };
    UserInteractionService.prototype.getContentInteractions = function (contentType, contentId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionRepository.findByContentTypeAndId(contentType, contentId)];
            });
        });
    };
    UserInteractionService.prototype.deleteInteraction = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getInteractionById(id)];
                    case 1:
                        _a.sent(); // Verifica si existe
                        return [2 /*return*/, this.userInteractionRepository["delete"](id)];
                }
            });
        });
    };
    UserInteractionService.prototype.getInteractionCountByContentType = function (contentType) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionRepository.getInteractionCountByContentType(contentType)];
            });
        });
    };
    UserInteractionService.prototype.getMostInteractedContent = function (contentType, limit) {
        if (limit === void 0) { limit = 10; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionRepository.getMostInteractedContent(contentType, limit)];
            });
        });
    };
    UserInteractionService.prototype.recordInteraction = function (userId, contentType, contentId, interactionType, section_name) {
        return __awaiter(this, void 0, void 0, function () {
            var interactionData, data;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        interactionData = {
                            user_id: userId,
                            content_type: contentType,
                            interaction_type: interactionType
                        };
                        switch (contentType) {
                            case 'promotion':
                                interactionData.promotion_id = contentId;
                                break;
                            case 'news':
                                interactionData.news_id = contentId;
                                break;
                            case 'advertisement':
                                interactionData.advertisement_id = contentId;
                                break;
                            case 'modal':
                                interactionData.modal_id = contentId;
                                break;
                            case 'offer':
                                interactionData.offer_id = contentId;
                                break;
                            case 'banner':
                                interactionData.banner_id = contentId;
                                break;
                            default:
                                interactionData.section_name = section_name;
                        }
                        return [4 /*yield*/, this.createInteraction(interactionData)];
                    case 1:
                        data = _a.sent();
                        return [2 /*return*/, data];
                }
            });
        });
    };
    UserInteractionService.prototype.listUserInteractionsForPanel = function (page, limit, sortBy, order, filters) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, interactions, total, parsedInteractions;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.userInteractionRepository.listUserInteractionsForPanel(page, limit, sortBy, order, filters)];
                    case 1:
                        _a = _b.sent(), interactions = _a.interactions, total = _a.total;
                        parsedInteractions = interactions.map(function (interaction) {
                            var content_id = interaction.promotion_id || interaction.news_id || interaction.advertisement_id || interaction.modal_id;
                            return _this.toResponseDto(interaction, content_id);
                        });
                        return [2 /*return*/, {
                                data: parsedInteractions,
                                meta: {
                                    current_page: +page,
                                    per_page: +limit,
                                    total_pages: Math.ceil(total / limit),
                                    total_elements: total,
                                    next_page: +page < Math.ceil(+total / +limit) ? +page + 1 : null,
                                    previous_page: page > 1 ? page - 1 : null
                                }
                            }];
                }
            });
        });
    };
    UserInteractionService.prototype.getAllUserInteractionsForExport = function (filters) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionRepository.getAllUserInteractionsForExport(filters)];
            });
        });
    };
    UserInteractionService.prototype.deleteInteractionsForUser = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userInteractionRepository.deleteInteractionsForUser(userId)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    UserInteractionService.prototype.toResponseDto = function (interaction, content_id) {
        return (0, class_transformer_1.plainToClass)(user_interactions_dto_1.UserInteractionResponseDto, __assign(__assign({}, interaction), { content_id: content_id }), { excludeExtraneousValues: true });
    };
    UserInteractionService = __decorate([
        (0, common_1.Injectable)()
    ], UserInteractionService);
    return UserInteractionService;
}());
exports.UserInteractionService = UserInteractionService;
