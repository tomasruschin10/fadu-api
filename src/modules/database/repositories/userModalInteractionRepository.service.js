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
exports.UserModalInteractionRepository = void 0;
var common_1 = require("@nestjs/common");
var typeorm_1 = require("typeorm");
var UserModalInteractionRepository = /** @class */ (function () {
    function UserModalInteractionRepository(userInteractionRepository) {
        this.userInteractionRepository = userInteractionRepository;
    }
    UserModalInteractionRepository.prototype.findAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionRepository.find()];
            });
        });
    };
    UserModalInteractionRepository.prototype.findOne = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var interaction;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userInteractionRepository.findOne({ where: { id: id } })];
                    case 1:
                        interaction = _a.sent();
                        if (!interaction) {
                            throw new common_1.NotFoundException("UserModalInteraction with ID \"".concat(id, "\" not found"));
                        }
                        return [2 /*return*/, interaction];
                }
            });
        });
    };
    UserModalInteractionRepository.prototype.create = function (interactionData) {
        return __awaiter(this, void 0, void 0, function () {
            var newInteraction;
            return __generator(this, function (_a) {
                newInteraction = this.userInteractionRepository.create(__assign(__assign({}, interactionData), { last_viewed: new Date() }));
                return [2 /*return*/, this.userInteractionRepository.save(newInteraction)];
            });
        });
    };
    UserModalInteractionRepository.prototype.update = function (id, interactionData) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userInteractionRepository.update(id, interactionData)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, this.findOne(id)];
                }
            });
        });
    };
    UserModalInteractionRepository.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userInteractionRepository["delete"](id)];
                    case 1:
                        result = _a.sent();
                        if (result.affected === 0) {
                            throw new common_1.NotFoundException("UserModalInteraction with ID \"".concat(id, "\" not found"));
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    UserModalInteractionRepository.prototype.findByUserAndModal = function (userId, modalId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.userInteractionRepository.findOne({
                        where: { user_id: userId, modal_id: modalId }
                    })];
            });
        });
    };
    UserModalInteractionRepository.prototype.updateOrCreateInteraction = function (userId, modalId) {
        return __awaiter(this, void 0, void 0, function () {
            var interaction;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.findByUserAndModal(userId, modalId)];
                    case 1:
                        interaction = _a.sent();
                        if (interaction) {
                            interaction.last_viewed = new Date();
                            return [2 /*return*/, this.userInteractionRepository.save(interaction)];
                        }
                        else {
                            return [2 /*return*/, this.create({ user_id: userId, modal_id: modalId })];
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    UserModalInteractionRepository.prototype.getRecentInteractions = function (userId, days) {
        return __awaiter(this, void 0, void 0, function () {
            var date;
            return __generator(this, function (_a) {
                date = new Date();
                date.setDate(date.getDate() - days);
                return [2 /*return*/, this.userInteractionRepository.find({
                        where: {
                            user_id: userId,
                            last_viewed: (0, typeorm_1.LessThanOrEqual)(date)
                        },
                        relations: ['modal']
                    })];
            });
        });
    };
    UserModalInteractionRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)('USER_MODAL_INTERACTION_REPOSITORY'))
    ], UserModalInteractionRepository);
    return UserModalInteractionRepository;
}());
exports.UserModalInteractionRepository = UserModalInteractionRepository;
