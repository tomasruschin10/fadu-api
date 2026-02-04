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
exports.SharedService = void 0;
var common_1 = require("@nestjs/common");
var SharedService = /** @class */ (function () {
    function SharedService(httpService, userRepository) {
        this.httpService = httpService;
        this.userRepository = userRepository;
    }
    SharedService.prototype.toArray = function (data) {
        var keys = Object.keys(data);
        var res = [];
        for (var _i = 0, keys_1 = keys; _i < keys_1.length; _i++) {
            var item = keys_1[_i];
            data[item].id = item;
            res.push(data[item]);
        }
        return res;
    };
    SharedService.prototype.updateObject = function (object, request) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                Object.keys(object).map(function (key) {
                    if (request[key] || request[key] == 0) {
                        if (request[key] !== '') {
                            object[key] = request[key];
                        }
                    }
                });
                return [2 /*return*/, object];
            });
        });
    };
    SharedService.prototype.sendNotification = function (request, userData) {
        return __awaiter(this, void 0, void 0, function () {
            var title, user_to, user, _a, requestConfig, body;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        title = request.title;
                        user_to = request.user_to;
                        if (!userData) return [3 /*break*/, 1];
                        _a = userData;
                        return [3 /*break*/, 3];
                    case 1: return [4 /*yield*/, this.userRepository.findById(user_to)
                        // if (!user) throw new HttpException('User not found', HttpStatus.NOT_FOUND)
                        // if (!user.device_token) throw new HttpException('User device token not found', HttpStatus.NOT_FOUND)
                    ];
                    case 2:
                        _a = _b.sent();
                        _b.label = 3;
                    case 3:
                        user = _a;
                        // if (!user) throw new HttpException('User not found', HttpStatus.NOT_FOUND)
                        // if (!user.device_token) throw new HttpException('User device token not found', HttpStatus.NOT_FOUND)
                        if (!user)
                            return [2 /*return*/, 'User not found'];
                        if (!user.device_token)
                            return [2 /*return*/, 'User device token not found'];
                        requestConfig = {
                            headers: {
                                'Content-Type': 'application/json'
                            }
                        };
                        body = {
                            "to": user.device_token,
                            "title": title,
                            "body": request.message.substring(0, 100),
                            "sound": "default"
                        };
                        return [4 /*yield*/, this.httpService.post("https://exp.host/--/api/v2/push/send", body, requestConfig).toPromise().then(function (v) { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
                                return [2 /*return*/, console.log(true)];
                            }); }); })["catch"](function (err) { return console.log(false); })];
                    case 4:
                        _b.sent();
                        return [2 /*return*/, true];
                }
            });
        });
    };
    SharedService.prototype.formatPagination = function (page, per_page, data, repository, filters, substract_from_total, relations) {
        if (filters === void 0) { filters = { filtersQueries: [], filtersValues: {}, joinString: ' AND ' }; }
        if (substract_from_total === void 0) { substract_from_total = 0; }
        if (relations === void 0) { relations = []; }
        return __awaiter(this, void 0, void 0, function () {
            var pPage, pPerPage, total_elements_query, total_elements_query_result, total_elements, total_pages, next_page, previous_page;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        pPage = parseInt(page);
                        pPerPage = parseInt(per_page);
                        return [4 /*yield*/, repository
                                .createQueryBuilder('t')];
                    case 1:
                        total_elements_query = _a.sent();
                        relations.forEach(function (relation) {
                            total_elements_query.leftJoinAndSelect("t.".concat(relation.name), relation.abreviation);
                        });
                        return [4 /*yield*/, total_elements_query
                                .where(filters.filtersQueries.join(' AND '), filters.filtersValues)
                                .getCount()];
                    case 2:
                        total_elements_query_result = _a.sent();
                        total_elements = total_elements_query_result - substract_from_total;
                        total_pages = Math.ceil(total_elements / pPerPage);
                        next_page = pPage < total_pages ? pPage + 1 : null;
                        previous_page = pPage > 1 ? pPage - 1 : null;
                        return [2 /*return*/, {
                                data: data,
                                meta: {
                                    current_page: pPage,
                                    per_page: pPerPage,
                                    total_pages: total_pages,
                                    total_elements: total_elements,
                                    next_page: next_page,
                                    previous_page: previous_page
                                }
                            }];
                }
            });
        });
    };
    SharedService = __decorate([
        (0, common_1.Injectable)()
    ], SharedService);
    return SharedService;
}());
exports.SharedService = SharedService;
