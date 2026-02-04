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
exports.OpinionRepository = void 0;
var common_1 = require("@nestjs/common");
var helpers_1 = require("../../../utils/helpers");
var OpinionRepository = /** @class */ (function () {
    function OpinionRepository(opinionRepository, sharedService) {
        this.opinionRepository = opinionRepository;
        this.sharedService = sharedService;
    }
    OpinionRepository.prototype.create = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var opinion;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionRepository.create(request)];
                    case 1:
                        opinion = _a.sent();
                        return [4 /*yield*/, this.opinionRepository.save(opinion)
                            //return
                        ];
                    case 2:
                        _a.sent();
                        //return
                        return [2 /*return*/, opinion];
                }
            });
        });
    };
    // proximamente mas de un tag
    //
    OpinionRepository.prototype.getAll = function (data, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, query, params, sqlQueryBuilder, sql, ids, finalQuery, finalParams, queryBuilder;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = this.makeQuery(data), query = _a.query, params = _a.params;
                        sqlQueryBuilder = this.opinionRepository.createQueryBuilder('o')
                            .leftJoinAndSelect('o.opinionTags', 'ot')
                            .innerJoinAndSelect('o.student', 's')
                            .select(['o.id'])
                            .where(query, params)
                            .distinct(true)
                            .orderBy('o.id', 'DESC')
                            .limit(data.limit)
                            .offset(data.offset);
                        // Filtrar por faculty_id si está presente
                        if (faculty_id !== null && faculty_id !== undefined) {
                            sqlQueryBuilder.andWhere('s.faculty_id = :facultyId', { facultyId: faculty_id });
                        }
                        return [4 /*yield*/, sqlQueryBuilder.getMany()];
                    case 1:
                        sql = _b.sent();
                        if (!(sql.length > 0)) return [3 /*break*/, 3];
                        ids = sql.map(function (a) { return a.id; });
                        finalQuery = "o.id IN (:...ids)";
                        finalParams = { ids: ids };
                        if (data.career_id && data.career_id.trim() !== '') {
                            finalQuery += " AND s.career_id = :careerId";
                            finalParams.careerId = data.career_id;
                        }
                        if (data.startDate && data.endDate) {
                            finalQuery += " AND o.created_at BETWEEN :startDate AND :endDate";
                            finalParams.startDate = (0, helpers_1.parseDate)(data.startDate);
                            finalParams.endDate = (0, helpers_1.parseDate)(data.endDate);
                            finalParams.endDate.setHours(23, 59, 59, 999);
                        }
                        queryBuilder = this.opinionRepository.createQueryBuilder('o')
                            .leftJoinAndSelect('o.opinionTags', 'ot')
                            .leftJoinAndSelect('ot.tag', 't')
                            .innerJoinAndSelect('o.subject', 'os')
                            .innerJoinAndSelect('o.student', 's')
                            .innerJoinAndSelect('s.image', 'si')
                            .where(finalQuery, finalParams)
                            .loadRelationCountAndMap("o.answersCount", "o.answers")
                            .orderBy('o.id', 'DESC');
                        return [4 /*yield*/, queryBuilder.getMany()];
                    case 2: return [2 /*return*/, _b.sent()];
                    case 3: return [2 /*return*/, []];
                }
            });
        });
    };
    OpinionRepository.prototype.getAllForWeb = function (data, subjectsToFilter, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, query, params, page, per_page, totalQuery, opinionQuery, now, dayOfWeek, startOfWeek, endOfWeek, _b, total, opinions;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _a = this.makeQuery(data), query = _a.query, params = _a.params;
                        page = parseInt(data.page) || 1;
                        per_page = parseInt(data.per_page) || 10;
                        totalQuery = this.opinionRepository.createQueryBuilder('o')
                            .leftJoin('o.opinionTags', 'ot')
                            .innerJoin('o.student', 's')
                            .where(query, params)
                            .select(['o.id'])
                            .distinct(true);
                        opinionQuery = this.opinionRepository.createQueryBuilder('o')
                            .leftJoinAndSelect('o.opinionTags', 'ot')
                            .leftJoinAndSelect('ot.tag', 't')
                            .innerJoinAndSelect('o.subject', 'os')
                            .innerJoinAndSelect('o.student', 's')
                            .innerJoinAndSelect('s.image', 'si')
                            .where(query, params)
                            .loadRelationCountAndMap("o.answersCount", "o.answers")
                            .orderBy('o.id', 'DESC')
                            .skip((page - 1) * per_page)
                            .take(per_page);
                        // Filtrar por faculty_id si está presente
                        if (faculty_id !== null && !isNaN(faculty_id)) {
                            totalQuery.andWhere('s.faculty_id = :facultyId', { facultyId: faculty_id });
                            opinionQuery.andWhere('s.faculty_id = :facultyId', { facultyId: faculty_id });
                        }
                        if (data.career_id && data.career_id.trim() !== '') {
                            opinionQuery = opinionQuery.andWhere('s.career_id = :careerId', { careerId: data.career_id });
                        }
                        if (data.startDate && data.endDate) {
                            opinionQuery = opinionQuery.andWhere('o.created_at BETWEEN :startDate AND :endDate', {
                                startDate: (0, helpers_1.parseDate)(data.startDate),
                                endDate: (0, helpers_1.parseDate)(data.endDate).setHours(23, 59, 59, 999)
                            });
                        }
                        // Filtro semanal
                        if (data.filter === 'weekly') {
                            now = new Date();
                            dayOfWeek = now.getDay();
                            startOfWeek = new Date(now);
                            startOfWeek.setDate(now.getDate() - dayOfWeek);
                            startOfWeek.setHours(0, 0, 0, 0);
                            endOfWeek = new Date(startOfWeek);
                            endOfWeek.setDate(startOfWeek.getDate() + 6);
                            endOfWeek.setHours(23, 59, 59, 999);
                            totalQuery.andWhere('o.created_at BETWEEN :weekStart AND :weekEnd', {
                                weekStart: startOfWeek,
                                weekEnd: endOfWeek
                            });
                            opinionQuery = opinionQuery.andWhere('o.created_at BETWEEN :weekStart AND :weekEnd', {
                                weekStart: startOfWeek,
                                weekEnd: endOfWeek
                            });
                        }
                        return [4 /*yield*/, Promise.all([
                                totalQuery.getCount(),
                                opinionQuery.getMany()
                            ])];
                    case 1:
                        _b = _c.sent(), total = _b[0], opinions = _b[1];
                        return [2 /*return*/, { total: total, opinions: opinions }];
                }
            });
        });
    };
    OpinionRepository.prototype.getAllForExport = function (data, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, query, params, sqlQueryBuilder, sql, ids, finalQuery, finalParams, queryBuilder;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = this.makeQuery(data), query = _a.query, params = _a.params;
                        sqlQueryBuilder = this.opinionRepository.createQueryBuilder('o')
                            .leftJoinAndSelect('o.opinionTags', 'ot')
                            .innerJoinAndSelect('o.student', 's')
                            .select(['o.id'])
                            .where(query, params)
                            .distinct(true)
                            .orderBy('o.id', 'DESC');
                        // Filtrar por faculty_id si está presente
                        if (faculty_id !== null && !isNaN(faculty_id)) {
                            sqlQueryBuilder.andWhere('s.faculty_id = :facultyId', { facultyId: faculty_id });
                        }
                        return [4 /*yield*/, sqlQueryBuilder.getMany()];
                    case 1:
                        sql = _b.sent();
                        if (!(sql.length > 0)) return [3 /*break*/, 3];
                        ids = sql.map(function (a) { return a.id; });
                        finalQuery = "o.id IN (:...ids)";
                        finalParams = { ids: ids };
                        if (data.career_id && data.career_id.trim() !== '') {
                            finalQuery += " AND s.career_id = :careerId";
                            finalParams.careerId = data.career_id;
                        }
                        if (data.startDate && data.endDate) {
                            finalQuery += " AND o.created_at BETWEEN :startDate AND :endDate";
                            finalParams.startDate = (0, helpers_1.parseDate)(data.startDate);
                            finalParams.endDate = (0, helpers_1.parseDate)(data.endDate);
                            finalParams.endDate.setHours(23, 59, 59, 999);
                        }
                        // Añadir filtro de facultad a la consulta final si está presente
                        if (faculty_id !== null && !isNaN(faculty_id)) {
                            finalQuery += " AND s.faculty_id = :facultyId";
                            finalParams.facultyId = faculty_id;
                        }
                        queryBuilder = this.opinionRepository.createQueryBuilder('o')
                            .leftJoinAndSelect('o.opinionTags', 'ot')
                            .leftJoinAndSelect('ot.tag', 't')
                            .innerJoinAndSelect('o.subject', 'os')
                            .innerJoinAndSelect('o.student', 's')
                            .innerJoinAndSelect('s.image', 'si')
                            .where(finalQuery, finalParams)
                            .loadRelationCountAndMap("o.answersCount", "o.answers")
                            .orderBy('o.id', 'DESC');
                        return [4 /*yield*/, queryBuilder.getMany()];
                    case 2: return [2 /*return*/, _b.sent()];
                    case 3: return [2 /*return*/, []];
                }
            });
        });
    };
    OpinionRepository.prototype.makeQuery = function (data) {
        var query = "";
        var params = {};
        if (data.tags) {
            query = "(";
            data.tags.forEach(function (tag, index) {
                if (index > 0)
                    query += ' OR ';
                query += "ot.tag_id = :tag".concat(index);
                params["tag".concat(index)] = tag;
            });
            query += ")";
        }
        if (data.student_id) {
            if (query !== "")
                query += ' AND ';
            query += "o.student_id = :studentId";
            params.studentId = data.student_id;
        }
        if (data.subject_id) {
            if (query !== "")
                query += ' AND ';
            query += "o.subject_id = :subjectId";
            params.subjectId = data.subject_id;
        }
        if (data.search) {
            if (query !== "")
                query += ' AND ';
            query += "(o.description LIKE :search OR o.title LIKE :search)";
            params.search = "%".concat(data.search, "%");
        }
        if (data.career_id && data.career_id.trim() !== '') {
            if (query !== "")
                query += ' AND ';
            query += "s.career_id = :careerId";
            params.careerId = data.career_id;
        }
        if (data.startDate && data.endDate) {
            if (query !== "")
                query += ' AND ';
            query += "o.created_at BETWEEN :startDate AND :endDate";
            params.startDate = (0, helpers_1.parseDate)(data.startDate);
            params.endDate = (0, helpers_1.parseDate)(data.endDate);
            params.endDate.setHours(23, 59, 59, 999);
        }
        return { query: query, params: params };
    };
    OpinionRepository.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var opinion;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionRepository
                            .createQueryBuilder('o')
                            .leftJoinAndSelect('o.opinionTags', 'ot')
                            .leftJoinAndSelect('ot.tag', 't')
                            .leftJoinAndSelect('o.subject', 's')
                            .loadRelationCountAndMap('s.opinionsCount', 's.opinions')
                            .where("o.id = ".concat(id))
                            .getOne()];
                    case 1:
                        opinion = _a.sent();
                        if (!opinion) {
                            throw new common_1.HttpException('error! record not found', common_1.HttpStatus.NOT_FOUND);
                        }
                        return [2 /*return*/, opinion];
                }
            });
        });
    };
    OpinionRepository.prototype.findOpinion = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionRepository.findOne(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OpinionRepository.prototype.update = function (id, request) {
        return __awaiter(this, void 0, void 0, function () {
            var opinion;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionRepository.createQueryBuilder('o')
                            .leftJoinAndSelect('o.opinionTags', 'ot')
                            .leftJoinAndSelect('ot.tag', 't')
                            .where("o.id = ".concat(id))
                            .getOne()];
                    case 1:
                        opinion = _a.sent();
                        if (!opinion)
                            throw new common_1.HttpException('error! record not found', common_1.HttpStatus.NOT_FOUND);
                        return [4 /*yield*/, this.sharedService.updateObject(opinion, request)];
                    case 2:
                        opinion = _a.sent();
                        return [4 /*yield*/, this.opinionRepository.save(opinion)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, opinion];
                }
            });
        });
    };
    OpinionRepository.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var opinion;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionRepository.findOne(id)];
                    case 1:
                        opinion = _a.sent();
                        if (!opinion)
                            throw new common_1.HttpException('error! record not found', common_1.HttpStatus.NOT_FOUND);
                        return [4 /*yield*/, this.opinionRepository["delete"](opinion.id)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, opinion];
                }
            });
        });
    };
    OpinionRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)('OPINION_REPOSITORY'))
    ], OpinionRepository);
    return OpinionRepository;
}());
exports.OpinionRepository = OpinionRepository;
