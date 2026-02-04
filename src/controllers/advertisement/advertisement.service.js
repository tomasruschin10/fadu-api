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
exports.AdvertisementService = void 0;
var common_1 = require("@nestjs/common");
var AdvertisementService = /** @class */ (function () {
    function AdvertisementService(advertisementRepository, imageRepository, firestorageService, careerRepository) {
        this.advertisementRepository = advertisementRepository;
        this.imageRepository = imageRepository;
        this.firestorageService = firestorageService;
        this.careerRepository = careerRepository;
    }
    AdvertisementService.prototype.create = function (request, file) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, advertisement;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = request;
                        return [4 /*yield*/, this.imageRepository.create(file)];
                    case 1:
                        _a.image_id = (_b.sent()).id;
                        request.career_id = request.career_id == 'null' ? null : request.career_id;
                        request.promotion_id = request.promotion_id == 'null' ? null : +request.promotion_id;
                        return [4 /*yield*/, this.advertisementRepository.create(request)];
                    case 2:
                        advertisement = _b.sent();
                        if (!advertisement)
                            throw new common_1.BadRequestException(['incorrect data']);
                        return [4 /*yield*/, this.advertisementRepository.getById(advertisement.id)];
                    case 3: return [2 /*return*/, _b.sent()];
                }
            });
        });
    };
    AdvertisementService.prototype.getAll = function (active, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var advertisements;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.advertisementRepository.getAll(active, faculty_id)];
                    case 1:
                        advertisements = _a.sent();
                        return [2 /*return*/, advertisements];
                }
            });
        });
    };
    AdvertisementService.prototype.getByKey = function (key, career_id) {
        return __awaiter(this, void 0, void 0, function () {
            var career, faculty_id, advertisements;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.careerRepository.getById(career_id)];
                    case 1:
                        career = _a.sent();
                        faculty_id = (career === null || career === void 0 ? void 0 : career.faculty_id) || null;
                        return [4 /*yield*/, this.advertisementRepository.getByKey(key, career_id, faculty_id)];
                    case 2:
                        advertisements = _a.sent();
                        return [2 /*return*/, advertisements];
                }
            });
        });
    };
    AdvertisementService.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var advertisement;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.advertisementRepository.getById(id)];
                    case 1:
                        advertisement = _a.sent();
                        return [2 /*return*/, advertisement];
                }
            });
        });
    };
    AdvertisementService.prototype.update = function (id, request, file) {
        return __awaiter(this, void 0, void 0, function () {
            var advertisement;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        request.career_id = request.career_id == 'null' ? null : request.career_id;
                        request.promotion_id = request.promotion_id == 'null' ? null : +request.promotion_id;
                        return [4 /*yield*/, this.advertisementRepository.update(id, request)];
                    case 1:
                        advertisement = _a.sent();
                        if (!file) return [3 /*break*/, 4];
                        return [4 /*yield*/, this.deleteFirebase(advertisement.image_id)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.imageRepository.update(advertisement.image_id, file)];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4: return [4 /*yield*/, this.advertisementRepository.getById(advertisement.id)];
                    case 5: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AdvertisementService.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var advertisement;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.advertisementRepository["delete"](id)];
                    case 1:
                        advertisement = _a.sent();
                        return [4 /*yield*/, this.deleteFirebase(advertisement.image_id)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.imageRepository["delete"](advertisement.image_id)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, { statusCode: 200, message: 'removed' }];
                }
            });
        });
    };
    AdvertisementService.prototype.deleteFirebase = function (image_id) {
        return __awaiter(this, void 0, void 0, function () {
            var image, _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.imageRepository.getById(image_id)];
                    case 1:
                        image = _b.sent();
                        if (!image) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.firestorageService.remove(image.name)];
                    case 2:
                        _a = _b.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        _a = null;
                        _b.label = 4;
                    case 4:
                        _a;
                        return [2 /*return*/, true];
                }
            });
        });
    };
    AdvertisementService = __decorate([
        (0, common_1.Injectable)()
    ], AdvertisementService);
    return AdvertisementService;
}());
exports.AdvertisementService = AdvertisementService;
