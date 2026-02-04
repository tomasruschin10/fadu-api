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
exports.PaidBannerRepository = void 0;
var common_1 = require("@nestjs/common");
var paidBanner_enum_1 = require("@/controllers/paidBanner/paidBanner.enum");
var PaidBannerRepository = /** @class */ (function () {
    function PaidBannerRepository(paidBannerRepository) {
        this.paidBannerRepository = paidBannerRepository;
    }
    PaidBannerRepository.prototype.findOneById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var banner;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.paidBannerRepository.findOne(id)];
                    case 1:
                        banner = _a.sent();
                        if (!banner) {
                            throw new common_1.NotFoundException("PaidBanner with ID \"".concat(id, "\" not found"));
                        }
                        return [2 /*return*/, banner];
                }
            });
        });
    };
    PaidBannerRepository.prototype.findAll = function (faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.paidBannerRepository.find({
                        relations: ['image', 'faculty', 'career'],
                        where: { faculty_id: faculty_id },
                        order: { order: 'ASC' }
                    })];
            });
        });
    };
    PaidBannerRepository.prototype.findBannersByFacultyAndCareer = function (facultyId, careerId, location) {
        if (location === void 0) { location = 'ALL'; }
        return __awaiter(this, void 0, void 0, function () {
            var currentDate, queryBuilder;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        currentDate = new Date();
                        queryBuilder = this.paidBannerRepository.createQueryBuilder('banner')
                            .leftJoinAndSelect('banner.image', 'image')
                            .leftJoinAndSelect('banner.faculty', 'faculty')
                            .leftJoinAndSelect('banner.career', 'career')
                            .where('DATE(banner.date_start) <= DATE(:currentDate)', { currentDate: currentDate })
                            .andWhere('DATE(banner.date_end) >= DATE(:currentDate)', { currentDate: currentDate })
                            .orderBy('banner.order', 'ASC');
                        if (facultyId) {
                            queryBuilder.andWhere('banner.faculty_id = :facultyId', { facultyId: facultyId });
                        }
                        if (careerId) {
                            queryBuilder.andWhere('(banner.career_id = :careerId OR banner.career_id IS NULL)', { careerId: careerId });
                        }
                        // Filtrar por ubicación: mostrar banners con location=ALL o con la ubicación específica
                        if (location === 'ALL') {
                            queryBuilder.andWhere('banner.location = :locationAll', { locationAll: paidBanner_enum_1.BannerLocation.ALL });
                        }
                        else {
                            queryBuilder.andWhere('(banner.location = :locationAll OR banner.location = :locationSpecific)', {
                                locationAll: paidBanner_enum_1.BannerLocation.ALL,
                                locationSpecific: paidBanner_enum_1.BannerLocation[location]
                            });
                        }
                        return [4 /*yield*/, queryBuilder.getMany()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PaidBannerRepository.prototype.create = function (bannerPayload) {
        return __awaiter(this, void 0, void 0, function () {
            var banner;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        banner = this.paidBannerRepository.create(bannerPayload);
                        return [4 /*yield*/, this.paidBannerRepository.save(banner)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PaidBannerRepository.prototype.update = function (id, bannerPayload) {
        return __awaiter(this, void 0, void 0, function () {
            var banner, updatedBanner;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        // Check if bannerPayload has any properties to update
                        if (!bannerPayload || Object.keys(bannerPayload).length === 0) {
                            throw new Error('Update payload cannot be empty');
                        }
                        return [4 /*yield*/, this.findOneById(id)];
                    case 1:
                        banner = _a.sent();
                        updatedBanner = Object.assign(banner, bannerPayload);
                        // Save the updated banner
                        return [4 /*yield*/, this.paidBannerRepository.save(updatedBanner)];
                    case 2:
                        // Save the updated banner
                        _a.sent();
                        return [4 /*yield*/, this.findOneById(id)];
                    case 3: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    PaidBannerRepository.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.paidBannerRepository["delete"](id)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PaidBannerRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)("PAID_BANNER_REPOSITORY"))
    ], PaidBannerRepository);
    return PaidBannerRepository;
}());
exports.PaidBannerRepository = PaidBannerRepository;
