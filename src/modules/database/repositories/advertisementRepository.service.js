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
exports.AdvertisementRepository = void 0;
var common_1 = require("@nestjs/common");
var AdvertisementRepository = /** @class */ (function () {
    function AdvertisementRepository(advertisementsRepository, sharedService) {
        this.advertisementsRepository = advertisementsRepository;
        this.sharedService = sharedService;
    }
    AdvertisementRepository.prototype.create = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var advertisement;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.advertisementsRepository.create(request)];
                    case 1:
                        advertisement = _a.sent();
                        return [4 /*yield*/, this.advertisementsRepository.save(advertisement)
                            //return
                        ];
                    case 2:
                        _a.sent();
                        //return
                        return [2 /*return*/, advertisement];
                }
            });
        });
    };
    AdvertisementRepository.prototype.getAll = function (active, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var date, query;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        date = new Date(Date.now()).toISOString();
                        query = this.advertisementsRepository.createQueryBuilder('a')
                            .innerJoinAndSelect('a.image', 'ai')
                            .innerJoinAndSelect('a.partner', 'ap')
                            .leftJoinAndSelect('a.career', 'ac')
                            .where(active && active == 'active' ? "a.date_start <= '".concat(date, "' && a.date_end >= '").concat(date, "'") : '')
                            .orderBy('a.order', 'ASC');
                        if (faculty_id) {
                            query.andWhere("a.faculty_id = ".concat(faculty_id));
                        }
                        return [4 /*yield*/, query.getMany()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AdvertisementRepository.prototype.getByKey = function (key, career_id, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var query;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        query = this.advertisementsRepository.createQueryBuilder('a')
                            .innerJoinAndSelect('a.image', 'ai')
                            .innerJoinAndSelect('a.partner', 'ap')
                            .leftJoinAndSelect('a.career', 'ac')
                            .where('a.key = :key', { key: key });
                        query.andWhere('DATE(a.date_start) <= DATE(NOW()) AND DATE(a.date_end) >= DATE(NOW())');
                        query.orderBy('a.order', 'ASC');
                        if (career_id) {
                            query.andWhere('(a.career_id = :careerId OR a.career_id IS NULL)', { careerId: career_id });
                        }
                        if (faculty_id) {
                            query.andWhere("a.faculty_id = :facultyId", { facultyId: faculty_id });
                        }
                        return [4 /*yield*/, query.getMany()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AdvertisementRepository.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var advertisement;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.advertisementsRepository.createQueryBuilder('a')
                            .innerJoinAndSelect('a.image', 'ai')
                            .innerJoinAndSelect('a.partner', 'ap')
                            .leftJoinAndSelect('a.career', 'ac')
                            .leftJoinAndSelect('a.promotion', 'apr')
                            .where("a.id = ".concat(id))
                            .getOne()];
                    case 1:
                        advertisement = _a.sent();
                        if (!advertisement) {
                            throw new common_1.HttpException('error! record not found', common_1.HttpStatus.NOT_FOUND);
                        }
                        return [2 /*return*/, advertisement];
                }
            });
        });
    };
    AdvertisementRepository.prototype.update = function (id, request) {
        return __awaiter(this, void 0, void 0, function () {
            var advertisement;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.advertisementsRepository.findOne(id)];
                    case 1:
                        advertisement = _a.sent();
                        if (!advertisement)
                            throw new common_1.HttpException('error! record not found', common_1.HttpStatus.NOT_FOUND);
                        return [4 /*yield*/, this.sharedService.updateObject(advertisement, request)];
                    case 2:
                        advertisement = _a.sent();
                        advertisement.career_id = request.career_id == null ? null : advertisement.career_id;
                        return [4 /*yield*/, this.advertisementsRepository.save(advertisement)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, advertisement];
                }
            });
        });
    };
    AdvertisementRepository.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var advertisement;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.advertisementsRepository.findOne(id)];
                    case 1:
                        advertisement = _a.sent();
                        if (!advertisement)
                            throw new common_1.HttpException('error! record not found', common_1.HttpStatus.NOT_FOUND);
                        return [4 /*yield*/, this.advertisementsRepository["delete"](advertisement.id)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, advertisement];
                }
            });
        });
    };
    AdvertisementRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)('ADVERTISEMENT_REPOSITORY'))
    ], AdvertisementRepository);
    return AdvertisementRepository;
}());
exports.AdvertisementRepository = AdvertisementRepository;
