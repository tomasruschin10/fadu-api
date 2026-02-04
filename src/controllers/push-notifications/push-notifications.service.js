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
exports.PushNotificationsService = void 0;
var common_1 = require("@nestjs/common");
var OneSignal = require("@onesignal/node-onesignal");
var config = require("config");
var PushNotificationsService = /** @class */ (function () {
    function PushNotificationsService(scheduledPushNotificationRepository) {
        this.scheduledPushNotificationRepository = scheduledPushNotificationRepository;
        this.restApiKey = config.get("oneSignal.restApiKey");
        this.appId = config.get("oneSignal.appId");
        this.client = this.getClient();
    }
    PushNotificationsService.prototype.getClient = function () {
        var configuration = OneSignal.createConfiguration({
            restApiKey: this.restApiKey
        });
        var client = new OneSignal.DefaultApi(configuration);
        return client;
    };
    PushNotificationsService.prototype.getAll = function (page, per_page) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.scheduledPushNotificationRepository.getAll(page, per_page)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PushNotificationsService.prototype.sendMessage = function (name, contents, headings, segments) {
        if (segments === void 0) { segments = []; }
        return __awaiter(this, void 0, void 0, function () {
            var notification, id, response;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        notification = new OneSignal.Notification();
                        notification.app_id = this.appId;
                        notification.included_segments = segments;
                        // notification.included_segments = segments.concat(['Subscribed Users', 'Total Subscriptions'])
                        notification.name = name;
                        notification.contents = contents;
                        // required for Huawei
                        notification.headings = headings;
                        return [4 /*yield*/, this.client.createNotification(notification)];
                    case 1:
                        id = (_a.sent()).id;
                        return [4 /*yield*/, this.client.getNotification(this.appId, id)];
                    case 2:
                        response = _a.sent();
                        return [2 /*return*/, response];
                }
            });
        });
    };
    PushNotificationsService.prototype.scheduled = function (data) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!!data.date) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.sendMessage(data.title, { en: data.description }, { en: data.title }, ['Total Subscriptions'])];
                    case 1:
                        _a.sent();
                        data.date = new Date().toISOString();
                        data.sent = true;
                        _a.label = 2;
                    case 2: return [4 /*yield*/, this.scheduledPushNotificationRepository.create(data)];
                    case 3: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PushNotificationsService.prototype.sendAllPendingNotification = function () {
        return __awaiter(this, void 0, void 0, function () {
            var pendingNotifications, promises;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.scheduledPushNotificationRepository.getAllPending()];
                    case 1:
                        pendingNotifications = _a.sent();
                        promises = pendingNotifications.map(function (notification) { return __awaiter(_this, void 0, void 0, function () {
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, this.sendMessage(notification.title, { en: notification.description }, { en: notification.title }, ['Total Subscriptions'])];
                                    case 1:
                                        _a.sent();
                                        notification.sent = true;
                                        return [4 /*yield*/, this.scheduledPushNotificationRepository.updateNotification(notification.id, notification)];
                                    case 2:
                                        _a.sent();
                                        return [2 /*return*/];
                                }
                            });
                        }); });
                        return [4 /*yield*/, Promise.all(promises)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PushNotificationsService.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.scheduledPushNotificationRepository["delete"](id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PushNotificationsService = __decorate([
        (0, common_1.Injectable)()
    ], PushNotificationsService);
    return PushNotificationsService;
}());
exports.PushNotificationsService = PushNotificationsService;
