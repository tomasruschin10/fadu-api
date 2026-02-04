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
exports.GeneralNotificationService = void 0;
var common_1 = require("@nestjs/common");
var GeneralNotificationService = /** @class */ (function () {
    function GeneralNotificationService(generalNotificationRepository, notificationRepository, activityRepository, userRepository, sharedService) {
        this.generalNotificationRepository = generalNotificationRepository;
        this.notificationRepository = notificationRepository;
        this.activityRepository = activityRepository;
        this.userRepository = userRepository;
        this.sharedService = sharedService;
    }
    GeneralNotificationService.prototype.create = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var generalNotification, users, notification, _i, users_1, user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.generalNotificationRepository.create(request)];
                    case 1:
                        generalNotification = _a.sent();
                        if (!generalNotification)
                            throw new common_1.BadRequestException(["incorrect data"]);
                        return [4 /*yield*/, this.userRepository.getUsersTokens()];
                    case 2:
                        users = _a.sent();
                        notification = {
                            title: generalNotification.title,
                            message: generalNotification.description,
                            user_to: null
                        };
                        _i = 0, users_1 = users;
                        _a.label = 3;
                    case 3:
                        if (!(_i < users_1.length)) return [3 /*break*/, 6];
                        user = users_1[_i];
                        return [4 /*yield*/, this.sharedService.sendNotification(notification, user)];
                    case 4:
                        _a.sent();
                        _a.label = 5;
                    case 5:
                        _i++;
                        return [3 /*break*/, 3];
                    case 6: return [2 /*return*/, generalNotification];
                }
            });
        });
    };
    GeneralNotificationService.prototype.getAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            var generalNotifications;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.generalNotificationRepository.getAll()];
                    case 1:
                        generalNotifications = _a.sent();
                        return [2 /*return*/, generalNotifications];
                }
            });
        });
    };
    GeneralNotificationService.prototype.getUserNotification = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var generalNotifications, notifications, activities, res, _i, generalNotifications_1, item, datetime, time, date, _a, notifications_1, item, datetime, time, date, _b, activities_1, item, datetime, time, date;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, this.generalNotificationRepository.getLimit()];
                    case 1:
                        generalNotifications = _c.sent();
                        return [4 /*yield*/, this.notificationRepository.getByUser(id)];
                    case 2:
                        notifications = _c.sent();
                        return [4 /*yield*/, this.activityRepository.getByUser(id)];
                    case 3:
                        activities = _c.sent();
                        res = [];
                        for (_i = 0, generalNotifications_1 = generalNotifications; _i < generalNotifications_1.length; _i++) {
                            item = generalNotifications_1[_i];
                            datetime = item.created_at
                                .toISOString()
                                .substring(0, 16)
                                .split(/T/gim);
                            time = datetime[1];
                            date = datetime[0].split("-").reverse().join("/");
                            res.push({
                                body: item.description,
                                title: item.title,
                                date: "".concat(time, " - ").concat(date),
                                datetime: Date.parse(item.created_at.toISOString()),
                                image: "https://planetafacil.plenainclusion.org/wp-content/uploads/2020/04/bell-1096280_1280-820x820.png"
                            });
                        }
                        for (_a = 0, notifications_1 = notifications; _a < notifications_1.length; _a++) {
                            item = notifications_1[_a];
                            datetime = item.created_at
                                .toISOString()
                                .substring(0, 16)
                                .split(/T/gim);
                            time = datetime[1];
                            date = datetime[0].split("-").reverse().join("/");
                            res.push({
                                body: item.description,
                                title: item.title,
                                date: "".concat(time, " - ").concat(date),
                                datetime: Date.parse(item.created_at.toISOString()),
                                image: "https://planetafacil.plenainclusion.org/wp-content/uploads/2020/04/bell-1096280_1280-820x820.png"
                            });
                        }
                        for (_b = 0, activities_1 = activities; _b < activities_1.length; _b++) {
                            item = activities_1[_b];
                            datetime = item.created_at
                                .toISOString()
                                .substring(0, 16)
                                .split(/T/gim);
                            time = datetime[1];
                            date = datetime[0].split("-").reverse().join("/");
                            res.push({
                                body: "".concat(item.action, " ").concat(item.description),
                                title: item.title,
                                opinionsCount: item.opinions_count,
                                id: item.id,
                                date: "".concat(time, " - ").concat(date),
                                datetime: Date.parse(item.created_at.toISOString()),
                                image: "https://planetafacil.plenainclusion.org/wp-content/uploads/2020/04/bell-1096280_1280-820x820.png"
                            });
                        }
                        res.sort(function (a, b) {
                            return b.datetime - a.datetime;
                        });
                        return [2 /*return*/, res];
                }
            });
        });
    };
    // async update(id:number, request: any){
    //    const generalNotification = await this.generalNotificationRepository.update(id, request)
    //    return generalNotification;
    // }
    GeneralNotificationService.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var generalNotification;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.generalNotificationRepository["delete"](id)];
                    case 1:
                        generalNotification = _a.sent();
                        return [2 /*return*/, { statusCode: 200, message: "removed" }];
                }
            });
        });
    };
    GeneralNotificationService = __decorate([
        (0, common_1.Injectable)()
    ], GeneralNotificationService);
    return GeneralNotificationService;
}());
exports.GeneralNotificationService = GeneralNotificationService;
