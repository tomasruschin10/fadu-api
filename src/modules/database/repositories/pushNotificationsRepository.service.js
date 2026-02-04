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
exports.ScheduledPushNotificationRepository = void 0;
var common_1 = require("@nestjs/common");
var class_transformer_1 = require("class-transformer");
var responsePushNotificationDto_dto_1 = require("../../../controllers/push-notifications/dto/responsePushNotificationDto.dto");
var ScheduledPushNotificationRepository = /** @class */ (function () {
    function ScheduledPushNotificationRepository(scheduledPushNotificationRepository, sharedService) {
        this.scheduledPushNotificationRepository = scheduledPushNotificationRepository;
        this.sharedService = sharedService;
    }
    ScheduledPushNotificationRepository.prototype.create = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var pushNotification;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        pushNotification = this.scheduledPushNotificationRepository.create(request);
                        return [4 /*yield*/, this.scheduledPushNotificationRepository.save(pushNotification)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, pushNotification];
                }
            });
        });
    };
    ScheduledPushNotificationRepository.prototype.updateNotification = function (id, updateData) {
        return __awaiter(this, void 0, void 0, function () {
            var notification;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.scheduledPushNotificationRepository.findOne(id)];
                    case 1:
                        notification = _a.sent();
                        if (!notification) {
                            throw new Error('Notification not found');
                        }
                        Object.assign(notification, updateData);
                        return [4 /*yield*/, this.scheduledPushNotificationRepository.save(notification)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, notification];
                }
            });
        });
    };
    ScheduledPushNotificationRepository.prototype.getAll = function (page, per_page) {
        return __awaiter(this, void 0, void 0, function () {
            var offset, query, data, response;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        offset = (parseInt(page) - 1) * parseInt(per_page);
                        return [4 /*yield*/, this.scheduledPushNotificationRepository.createQueryBuilder('t')
                                // .where('t.name LIKE :searchTerm', { searchTerm: `%${search}%` })
                                // .orWhere('t.description LIKE :searchTerm', { searchTerm: `%${search}%` })
                                // .orderBy(`t.${order_by}`, order_direction)
                                .skip(offset)
                                .take(parseInt(per_page))
                                .getMany()
                            // return query;
                        ];
                    case 1:
                        query = _a.sent();
                        data = (0, class_transformer_1.plainToClass)(responsePushNotificationDto_dto_1.responsePushNotificationDto, query, { excludeExtraneousValues: true });
                        return [4 /*yield*/, this.sharedService.formatPagination(page, per_page, data, this.scheduledPushNotificationRepository)];
                    case 2:
                        response = _a.sent();
                        return [2 /*return*/, response];
                }
            });
        });
    };
    ScheduledPushNotificationRepository.prototype.getAllPending = function () {
        return __awaiter(this, void 0, void 0, function () {
            var query;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.scheduledPushNotificationRepository.createQueryBuilder('t')
                            .where('t.date < :currentDate AND t.sent = :sent', { currentDate: new Date().toISOString(), sent: false })
                            .getMany()];
                    case 1:
                        query = _a.sent();
                        return [2 /*return*/, query];
                }
            });
        });
    };
    ScheduledPushNotificationRepository.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var notification;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.scheduledPushNotificationRepository.findOne(id)];
                    case 1:
                        notification = _a.sent();
                        if (!notification) {
                            throw new common_1.NotFoundException('Notification not found');
                        }
                        if (notification.sent) {
                            throw new common_1.NotAcceptableException('Notification already sent');
                        }
                        return [4 /*yield*/, this.scheduledPushNotificationRepository["delete"](id)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, { statusCode: 200, message: 'Notification deleted' }];
                }
            });
        });
    };
    ScheduledPushNotificationRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)("SCHEDULED_PUSH_NOTIFICATION_REPOSITORY"))
    ], ScheduledPushNotificationRepository);
    return ScheduledPushNotificationRepository;
}());
exports.ScheduledPushNotificationRepository = ScheduledPushNotificationRepository;
