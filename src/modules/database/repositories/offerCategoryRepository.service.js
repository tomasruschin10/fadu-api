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
exports.OfferCategoryRepository = void 0;
var common_1 = require("@nestjs/common");
var OfferCategoryRepository = /** @class */ (function () {
    function OfferCategoryRepository(offerCategorysRepository, sharedService, imageRepository) {
        var _this = this;
        this.offerCategorysRepository = offerCategorysRepository;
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
                                var currentItem, fallbackImage;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            currentItem = item;
                                            if (currentItem.images && currentItem.images.length > 0) {
                                                currentItem = __assign(__assign({}, currentItem), { image: currentItem.images[0] });
                                            }
                                            if (!((!currentItem.images || currentItem.images.length === 0) && currentItem.image_id)) return [3 /*break*/, 2];
                                            return [4 /*yield*/, this.imageRepository.getById(currentItem.image_id)];
                                        case 1:
                                            fallbackImage = _a.sent();
                                            currentItem = __assign(__assign({}, currentItem), { image: fallbackImage });
                                            _a.label = 2;
                                        case 2: return [2 /*return*/, currentItem];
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
    OfferCategoryRepository.prototype.create = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var offerCategory;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerCategorysRepository.create(request)];
                    case 1:
                        offerCategory = _a.sent();
                        return [4 /*yield*/, this.offerCategorysRepository.save(offerCategory)
                            //return
                            //Hacer una id en el getAll del repositorio de OfferCategories
                        ];
                    case 2:
                        _a.sent();
                        //return
                        //Hacer una id en el getAll del repositorio de OfferCategories
                        return [2 /*return*/, offerCategory];
                }
            });
        });
    };
    OfferCategoryRepository.prototype.getAll = function (career_id, search, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var queryBuilder, searchQuery, queryResult, _i, queryResult_1, category, _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        queryBuilder = this.offerCategorysRepository
                            .createQueryBuilder("o")
                            .leftJoinAndSelect("o.offers", "oo")
                            .leftJoinAndSelect("oo.images", "ooi")
                            .leftJoinAndSelect("oo.partner", "oop");
                        // Excluir categorías específicas
                        queryBuilder.where("o.id NOT IN (:...excludedIds)", {
                            excludedIds: [1, 2]
                        });
                        // Filtrar por career_id si se proporciona
                        if (career_id) {
                            queryBuilder.andWhere("(oo.career_id = :career_id OR oo.career_id IS NULL)", { career_id: career_id });
                        }
                        if (faculty_id) {
                            queryBuilder.andWhere("oo.faculty_id = :faculty_id", { faculty_id: faculty_id });
                        }
                        // Filtrar por término de búsqueda si se proporciona
                        if (search) {
                            searchQuery = search.trim();
                            if (searchQuery.length > 0) {
                                queryBuilder.andWhere("(oo.title LIKE :search OR oo.description LIKE :search)", { search: "%".concat(searchQuery, "%") });
                            }
                        }
                        // Agregar un filtro para incluir solo categorías con ofertas aprobadas
                        queryBuilder.andWhere("oo.approved = :approved", { approved: true });
                        return [4 /*yield*/, queryBuilder.orderBy("o.id", "DESC").getMany()];
                    case 1:
                        queryResult = _b.sent();
                        _i = 0, queryResult_1 = queryResult;
                        _b.label = 2;
                    case 2:
                        if (!(_i < queryResult_1.length)) return [3 /*break*/, 5];
                        category = queryResult_1[_i];
                        if (!(category.offers && category.offers.length > 0)) return [3 /*break*/, 4];
                        _a = category;
                        return [4 /*yield*/, this.normalizeImages(category.offers)];
                    case 3:
                        _a.offers = (_b.sent());
                        _b.label = 4;
                    case 4:
                        _i++;
                        return [3 /*break*/, 2];
                    case 5: return [2 /*return*/, queryResult];
                }
            });
        });
    };
    /*     async getAll(role_id, career_id, search): Promise<OfferCategory[] | string> {
    =======
    import { Injectable, Inject, HttpException, HttpStatus } from "@nestjs/common";
    import { Repository } from "typeorm";
    import { OfferCategory } from "../../../models/offerCategory.entity";
    import { SharedService } from "src/modules/shared/shared.service";
    @Injectable()
    export class OfferCategoryRepository {
      constructor(
        @Inject("OFFER_CATEGORY_REPOSITORY")
        private offerCategorysRepository: Repository<OfferCategory>,
        private sharedService: SharedService
      ) {}
    
      async create(request): Promise<any> {
        //save offerCategory
        const offerCategory = await this.offerCategorysRepository.create(request);
        await this.offerCategorysRepository.save(offerCategory);
    
        //return
        //Hacer una id en el getAll del repositorio de OfferCategories
        return offerCategory;
      }
    
      async getAll(
        career_id: number,
        search: string
      ): Promise<OfferCategory[] | string> {
        // Inicializar el constructor de consultas
        const queryBuilder = this.offerCategorysRepository
          .createQueryBuilder("o")
          .leftJoinAndSelect("o.offers", "oo")
          .leftJoinAndSelect("oo.image", "ooi")
          .leftJoinAndSelect("oo.partner", "oop");
    
        // Excluir categorías específicas
        queryBuilder.where("o.id NOT IN (:...excludedIds)", {
          excludedIds: [1, 2],
        });
    
        // Filtrar por career_id si se proporciona
        if (career_id) {
          queryBuilder.andWhere("oo.career_id = :career_id", { career_id });
        }
    
        // Filtrar por término de búsqueda si se proporciona
        if (search) {
          const searchQuery = search.trim();
          if (searchQuery.length > 0) {
            queryBuilder.andWhere(
              "(oo.title LIKE :search OR oo.description LIKE :search)",
              { search: `%${searchQuery}%` }
            );
          }
        }
    
        const queryResult = await queryBuilder.orderBy("o.id", "DESC").getMany();
    
        const categoriesWithApprovedOffers = queryResult.filter((category) =>
          category.offers.some((offer) => offer.approved)
        );
    
        return categoriesWithApprovedOffers;
      }
    
      /*     async getAll(role_id, career_id, search): Promise<OfferCategory[] | string> {
    >>>>>>> origin/main
            let where ='o.id != 1 AND o.id != 2'
            let query
    
            if(career_id) where+=` AND oo.career_id = ${career_id}`
            if(search) where+=` AND (oo.title LIKE '%${search}%' OR oo.description LIKE '%${search}%')`
    
            if (role_id == 1) {
                query = await this.offerCategorysRepository.createQueryBuilder('o')
                    .getMany()
            } else {
                query = await this.offerCategorysRepository.createQueryBuilder('o')
                    .leftJoinAndSelect('o.offers', 'oo')
                    .leftJoinAndSelect('oo.image', 'ooi')
                    .leftJoinAndSelect('oo.partner', 'oop')
                    .where(where)
                    .orderBy('o.id', 'DESC')
                    .getMany()
            }
    
            return query;
        } */
    OfferCategoryRepository.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var offerCategory;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerCategorysRepository.createQueryBuilder('o')
                            .leftJoinAndSelect('o.offers', 'oo')
                            .where("o.id = ".concat(id))
                            .getOne()];
                    case 1:
                        offerCategory = _a.sent();
                        if (!offerCategory) {
                            throw new common_1.HttpException('error! record not found', common_1.HttpStatus.NOT_FOUND);
                        }
                        return [2 /*return*/, offerCategory];
                }
            });
        });
    };
    OfferCategoryRepository.prototype.update = function (id, request) {
        return __awaiter(this, void 0, void 0, function () {
            var offerCategory;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerCategorysRepository.findOne(id)];
                    case 1:
                        offerCategory = _a.sent();
                        if (!offerCategory)
                            throw new common_1.HttpException('error! record not found', common_1.HttpStatus.NOT_FOUND);
                        return [4 /*yield*/, this.sharedService.updateObject(offerCategory, request)];
                    case 2:
                        offerCategory = _a.sent();
                        return [4 /*yield*/, this.offerCategorysRepository.save(offerCategory)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, offerCategory];
                }
            });
        });
    };
    OfferCategoryRepository.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var offerCategory;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerCategorysRepository.findOne(id)];
                    case 1:
                        offerCategory = _a.sent();
                        if (!offerCategory)
                            throw new common_1.HttpException('error! record not found', common_1.HttpStatus.NOT_FOUND);
                        return [4 /*yield*/, this.offerCategorysRepository["delete"](offerCategory.id)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, offerCategory];
                }
            });
        });
    };
    OfferCategoryRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)('OFFER_CATEGORY_REPOSITORY'))
    ], OfferCategoryRepository);
    return OfferCategoryRepository;
}());
exports.OfferCategoryRepository = OfferCategoryRepository;
