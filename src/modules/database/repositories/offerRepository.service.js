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
exports.OfferRepository = void 0;
var common_1 = require("@nestjs/common");
var OfferRepository = /** @class */ (function () {
    function OfferRepository(offersRepository, sharedService, imageRepository) {
        var _this = this;
        this.offersRepository = offersRepository;
        this.sharedService = sharedService;
        this.imageRepository = imageRepository;
        // Normaliza imágenes según la nueva lógica
        this.normalizeImages = function (itemOrItems) { return __awaiter(_this, void 0, void 0, function () {
            var items, normalizedItems;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        items = Array.isArray(itemOrItems) ? itemOrItems : [itemOrItems];
                        return [4 /*yield*/, Promise.all(items.map(function (item) { return __awaiter(_this, void 0, void 0, function () {
                                var fallbackImage;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            if (Array.isArray(item.images)) {
                                                if (item.images.length > 1) {
                                                    return [2 /*return*/, item]; // Si tiene varias imágenes, lo dejamos igual
                                                }
                                                else if (item.images.length === 1) {
                                                    return [2 /*return*/, __assign(__assign({}, item), { image: item.images[0], images: undefined })]; // Si tiene una imagen, cambiamos 'images' a 'image'
                                                }
                                            }
                                            if (!((!item.images || item.images.length === 0) && item.image_id)) return [3 /*break*/, 2];
                                            return [4 /*yield*/, this.imageRepository.getById(item.image_id)];
                                        case 1:
                                            fallbackImage = _a.sent();
                                            return [2 /*return*/, __assign(__assign({}, item), { image: fallbackImage || null })];
                                        case 2: return [2 /*return*/, item];
                                    }
                                });
                            }); }))];
                    case 1:
                        normalizedItems = _a.sent();
                        // Si el input original era un solo objeto, devolver un solo objeto
                        return [2 /*return*/, Array.isArray(itemOrItems) ? normalizedItems : normalizedItems[0]];
                }
            });
        }); };
    }
    OfferRepository.prototype.create = function (request, images) {
        return __awaiter(this, void 0, void 0, function () {
            var offer, _i, images_1, image;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        offer = this.offersRepository.create(request);
                        return [4 /*yield*/, this.offersRepository.save(offer)];
                    case 1:
                        _a.sent();
                        _i = 0, images_1 = images;
                        _a.label = 2;
                    case 2:
                        if (!(_i < images_1.length)) return [3 /*break*/, 5];
                        image = images_1[_i];
                        return [4 /*yield*/, this.imageRepository.assignOffer(image.id, offer)];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4:
                        _i++;
                        return [3 /*break*/, 2];
                    case 5: return [4 /*yield*/, this.normalizeImages(offer)];
                    case 6: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferRepository.prototype.getAll = function (career, search, onlyAvailable) {
        return __awaiter(this, void 0, void 0, function () {
            var queryBuilder, searchQuery, currentDate, offers;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        queryBuilder = this.offersRepository.createQueryBuilder('o')
                            .innerJoinAndSelect('o.offerCategory', 'oo')
                            .leftJoinAndSelect('o.image', 'oi')
                            .leftJoinAndSelect('o.partner', 'op')
                            .leftJoinAndSelect('o.career', 'os')
                            .where('o.offer_category_id NOT IN (:...categories)', { categories: [1, 2] })
                            .andWhere('o.approved = :approved', { approved: true });
                        if (career) {
                            queryBuilder.andWhere('o.career_id = :career', { career: career });
                        }
                        if (search) {
                            searchQuery = search.trim();
                            if (searchQuery.length > 0) {
                                queryBuilder.andWhere('(o.description LIKE :search OR o.title LIKE :search)', { search: "%".concat(searchQuery, "%") });
                            }
                        }
                        if (onlyAvailable) {
                            currentDate = new Date();
                            queryBuilder.andWhere('( (o.start_date <= :currentDate AND o.end_date >= :currentDate) OR (o.start_date IS NULL AND o.end_date IS NULL) )', { currentDate: currentDate });
                        }
                        return [4 /*yield*/, queryBuilder
                                .orderBy('o.order', 'ASC')
                                .getMany()];
                    case 1:
                        offers = _a.sent();
                        return [4 /*yield*/, this.normalizeImages(offers)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferRepository.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var offer;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offersRepository.createQueryBuilder('o')
                            .innerJoinAndSelect('o.offerCategory', 'oo')
                            .leftJoinAndSelect('o.images', 'oi')
                            .leftJoinAndSelect('o.partner', 'op')
                            .leftJoinAndSelect('o.career', 'oc')
                            .where("o.id = ".concat(id))
                            .getOne()];
                    case 1:
                        offer = _a.sent();
                        if (!offer) {
                            throw new common_1.HttpException('error! record not found', common_1.HttpStatus.NOT_FOUND);
                        }
                        return [4 /*yield*/, this.normalizeImages(offer)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferRepository.prototype.update = function (id, request) {
        return __awaiter(this, void 0, void 0, function () {
            var offer;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offersRepository.findOne(id)];
                    case 1:
                        offer = _a.sent();
                        if (!offer)
                            throw new common_1.HttpException('error! record not found', common_1.HttpStatus.NOT_FOUND);
                        return [4 /*yield*/, this.sharedService.updateObject(offer, request)];
                    case 2:
                        offer = _a.sent();
                        console.log("updateObject ", request, offer);
                        return [4 /*yield*/, this.offersRepository.save(offer)];
                    case 3:
                        _a.sent();
                        return [4 /*yield*/, this.normalizeImages(offer)];
                    case 4: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferRepository.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var offer;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offersRepository.findOne(id)];
                    case 1:
                        offer = _a.sent();
                        if (!offer)
                            throw new common_1.HttpException('error! record not found', common_1.HttpStatus.NOT_FOUND);
                        return [4 /*yield*/, this.offersRepository["delete"](offer.id)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.normalizeImages(offer)];
                    case 3: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferRepository.prototype.getWorkOffers = function (career, search, onlyAvailable) {
        return __awaiter(this, void 0, void 0, function () {
            var queryBuilder, currentDate, offers, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        queryBuilder = this.offersRepository.createQueryBuilder('o')
                            .innerJoinAndSelect('o.offerCategory', 'oo')
                            .leftJoinAndSelect('o.images', 'oi')
                            .leftJoinAndSelect('o.partner', 'op')
                            .leftJoinAndSelect('o.career', 'oc')
                            .where('o.offer_category_id = 1')
                            .andWhere('o.approved = 1');
                        if (career) {
                            queryBuilder.andWhere('o.career_id = :career', { career: career });
                        }
                        if (search) {
                            queryBuilder.andWhere('(o.description LIKE :search OR o.title LIKE :search)', { search: "%".concat(search, "%") });
                        }
                        if (onlyAvailable) {
                            currentDate = new Date();
                            queryBuilder.andWhere('( (o.start_date <= :currentDate AND o.end_date >= :currentDate) OR (o.start_date IS NULL AND o.end_date IS NULL) )', { currentDate: currentDate });
                        }
                        return [4 /*yield*/, queryBuilder
                                .orderBy('o.id', 'DESC')
                                .getMany()];
                    case 1:
                        offers = _a.sent();
                        return [4 /*yield*/, this.normalizeImages(offers)];
                    case 2: return [2 /*return*/, _a.sent()];
                    case 3:
                        error_1 = _a.sent();
                        console.error('Error in getWorkOffers:', error_1);
                        throw new Error('getWorkOffers error: ' + ((error_1 === null || error_1 === void 0 ? void 0 : error_1.message) || error_1));
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    OfferRepository.prototype.getCourseOffers = function (career, search) {
        return __awaiter(this, void 0, void 0, function () {
            var query, offers, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        query = this.offersRepository.createQueryBuilder('o')
                            .innerJoinAndSelect('o.offerCategory', 'oo')
                            .leftJoinAndSelect('o.image', 'oi')
                            .leftJoinAndSelect('o.partner', 'op')
                            .leftJoinAndSelect('o.career', 'oc')
                            .where("o.offer_category_id = :categoryId AND o.approved = :approved", { categoryId: 2, approved: 1 });
                        if (career) {
                            query = query.andWhere("o.career_id = :careerId", { careerId: career });
                        }
                        if (search) {
                            query = query.andWhere("(o.description LIKE :search OR o.title LIKE :search)", { search: "%".concat(search, "%") });
                        }
                        query = query.orderBy('o.id', 'DESC');
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, , 5]);
                        return [4 /*yield*/, query.getMany()];
                    case 2:
                        offers = _a.sent();
                        return [4 /*yield*/, this.normalizeImages(offers)];
                    case 3: return [2 /*return*/, _a.sent()];
                    case 4:
                        error_2 = _a.sent();
                        return [2 /*return*/, "Error retrieving course offers."];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    OfferRepository.prototype.getAdminAll = function (search, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var queryBuilder, searchQuery, offers;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        queryBuilder = this.offersRepository.createQueryBuilder('o')
                            .innerJoinAndSelect('o.offerCategory', 'oo')
                            .leftJoinAndSelect('o.images', 'oi')
                            .leftJoinAndSelect('o.partner', 'op')
                            .leftJoinAndSelect('o.career', 'os')
                            .where('o.offer_category_id NOT IN (:...categories)', { categories: [1, 2] });
                        if (faculty_id) {
                            queryBuilder.andWhere('o.faculty_id = :facultyId', { facultyId: faculty_id });
                        }
                        if (search) {
                            searchQuery = search.trim();
                            if (searchQuery.length > 0) {
                                queryBuilder.andWhere('(o.description LIKE :search OR o.title LIKE :search)', { search: "%".concat(searchQuery, "%") });
                            }
                        }
                        return [4 /*yield*/, queryBuilder
                                .orderBy('o.order', 'ASC')
                                .getMany()];
                    case 1:
                        offers = _a.sent();
                        return [4 /*yield*/, this.normalizeImages(offers)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferRepository.prototype.getAdminWorkOffers = function (search) {
        return __awaiter(this, void 0, void 0, function () {
            var queryBuilder, offers;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        queryBuilder = this.offersRepository.createQueryBuilder('o')
                            .innerJoinAndSelect('o.offerCategory', 'oo')
                            .leftJoinAndSelect('o.image', 'oi')
                            .leftJoinAndSelect('o.partner', 'op')
                            .leftJoinAndSelect('o.career', 'oc')
                            .where('o.offer_category_id = 1');
                        if (search) {
                            queryBuilder.andWhere('(o.description LIKE :search OR o.title LIKE :search)', { search: "%".concat(search, "%") });
                        }
                        return [4 /*yield*/, queryBuilder
                                .orderBy('o.id', 'DESC')
                                .getMany()];
                    case 1:
                        offers = _a.sent();
                        return [4 /*yield*/, this.normalizeImages(offers)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferRepository.prototype.getAllCourseOffers = function (search) {
        return __awaiter(this, void 0, void 0, function () {
            var query, offers, error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        query = this.offersRepository.createQueryBuilder('o')
                            .innerJoinAndSelect('o.offerCategory', 'oo')
                            .leftJoinAndSelect('o.image', 'oi')
                            .leftJoinAndSelect('o.partner', 'op')
                            .leftJoinAndSelect('o.career', 'oc')
                            .where("o.offer_category_id = :categoryId", { categoryId: 2 });
                        if (search) {
                            query = query.andWhere("(o.description LIKE :search OR o.title LIKE :search)", { search: "%".concat(search, "%") });
                        }
                        query = query.orderBy('o.id', 'DESC');
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, , 5]);
                        return [4 /*yield*/, query.getMany()];
                    case 2:
                        offers = _a.sent();
                        return [4 /*yield*/, this.normalizeImages(offers)];
                    case 3: return [2 /*return*/, _a.sent()];
                    case 4:
                        error_3 = _a.sent();
                        console.error(error_3);
                        return [2 /*return*/, "Error retrieving course offers."];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    OfferRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)('OFFER_REPOSITORY'))
    ], OfferRepository);
    return OfferRepository;
}());
exports.OfferRepository = OfferRepository;
