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
exports.OpinionService = void 0;
var common_1 = require("@nestjs/common");
var class_transformer_1 = require("class-transformer");
var OpinionDto_dto_1 = require("./dto/OpinionDto.dto");
var VALID_REPORT_REASONS = new Set(["spam", "offensive", "false_info", "other"]);
var OpinionService = /** @class */ (function () {
    function OpinionService(opinionRepository, opinionTagRepository, tagRepository, activityRepository, subjectRepository, UserActionService, opinionReportRepository, opinionUsefulRepository) {
        this.opinionRepository = opinionRepository;
        this.opinionTagRepository = opinionTagRepository;
        this.tagRepository = tagRepository;
        this.activityRepository = activityRepository;
        this.subjectRepository = subjectRepository;
        this.UserActionService = UserActionService;
        this.opinionReportRepository = opinionReportRepository;
        this.opinionUsefulRepository = opinionUsefulRepository;
    }
    OpinionService.prototype.toggleUseful = function (opinionId, userId) {
        return __awaiter(this, void 0, void 0, function () {
            var opinion;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionRepository.getById(opinionId)];
                    case 1:
                        opinion = _a.sent();
                        if (!opinion) {
                            throw new common_1.HttpException("opinion not found", common_1.HttpStatus.NOT_FOUND);
                        }
                        return [4 /*yield*/, this.opinionUsefulRepository.toggle(opinionId, userId)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OpinionService.prototype.report = function (opinionId, userId, reason) {
        return __awaiter(this, void 0, void 0, function () {
            var opinion, existing;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!reason || !VALID_REPORT_REASONS.has(reason)) {
                            throw new common_1.BadRequestException(["invalid reason"]);
                        }
                        return [4 /*yield*/, this.opinionRepository.getById(opinionId)];
                    case 1:
                        opinion = _a.sent();
                        if (!opinion) {
                            throw new common_1.HttpException("opinion not found", common_1.HttpStatus.NOT_FOUND);
                        }
                        return [4 /*yield*/, this.opinionReportRepository.findByOpinionAndUser(opinionId, userId)];
                    case 2:
                        existing = _a.sent();
                        if (existing) {
                            return [2 /*return*/, { statusCode: 201, message: "already reported" }];
                        }
                        return [4 /*yield*/, this.opinionReportRepository.create(opinionId, userId, reason)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, { statusCode: 201, message: "reported" }];
                }
            });
        });
    };
    OpinionService.prototype.listReports = function () {
        var _this = this;
        return __awaiter(this, void 0, void 0, function () {
            var aggregated, withOpinions;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionReportRepository.listAggregated()];
                    case 1:
                        aggregated = _a.sent();
                        return [4 /*yield*/, Promise.all(aggregated.map(function (r) { return __awaiter(_this, void 0, void 0, function () {
                            var opinion;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, this.opinionRepository.getById(r.opinion_id)];
                                    case 1:
                                        opinion = _a.sent();
                                        return [2 /*return*/, Object.assign({}, r, { opinion: opinion })];
                                }
                            });
                        }); }))];
                    case 2:
                        withOpinions = _a.sent();
                        return [2 /*return*/, withOpinions];
                }
            });
        });
    };
    OpinionService.prototype.dismissReports = function (opinionId) {
        return __awaiter(this, void 0, void 0, function () {
            var deleted;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionReportRepository.deleteByOpinionId(opinionId)];
                    case 1:
                        deleted = _a.sent();
                        return [2 /*return*/, { statusCode: 200, deleted: deleted }];
                }
            });
        });
    };
    OpinionService.prototype.create = function (request, user_id) {
        return __awaiter(this, void 0, void 0, function () {
            var tags, opinion, oldTag, _i, tags_1, tag, _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        tags = request.tags;
                        delete request.tags;
                        request.student_id = user_id;
                        return [4 /*yield*/, this.opinionRepository.create(request)];
                    case 1:
                        opinion = _c.sent();
                        oldTag = [0];
                        _i = 0, tags_1 = tags;
                        _c.label = 2;
                    case 2:
                        if (!(_i < tags_1.length)) return [3 /*break*/, 5];
                        tag = tags_1[_i];
                        _b = (_a = oldTag).push;
                        return [4 /*yield*/, this.addTags(tag, opinion.id)];
                    case 3:
                        _b.apply(_a, [(_c.sent()).tag_id]);
                        _c.label = 4;
                    case 4:
                        _i++;
                        return [3 /*break*/, 2];
                    case 5: return [4 /*yield*/, this.opinionRepository.getById(opinion.id)];
                    case 6:
                        opinion = _c.sent();
                        return [4 /*yield*/, this.createActivity(opinion, user_id)];
                    case 7:
                        _c.sent();
                        return [4 /*yield*/, this.UserActionService.checkAndCreateAction("ADD_OPINION", opinion.student_id)];
                    case 8:
                        _c.sent();
                        return [4 /*yield*/, this.UserActionService.checkAndCreateAction("ACHIEVE_10_OPINIONS", opinion.student_id)];
                    case 9:
                        _c.sent();
                        return [2 /*return*/, opinion];
                }
            });
        });
    };
    OpinionService.prototype.createActivity = function (opinion, user_id) {
        return __awaiter(this, void 0, void 0, function () {
            var subject, activity;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectRepository.getById(opinion.subject_id)];
                    case 1:
                        subject = _a.sent();
                        activity = {
                            user_id: user_id,
                            action: "Comentaste",
                            subject_id: subject.id,
                            opinions_count: subject.opinionsCount,
                            title: subject.name,
                            description: "en la materia ".concat(subject.name),
                            type: "Comentario"
                        };
                        return [4 /*yield*/, this.activityRepository.create(activity)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    OpinionService.prototype.addTags = function (tag, opinion_id) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, tagByName, _b, newTag;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _a = tag.id;
                        if (!_a) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.tagRepository.findTag(tag.id)];
                    case 1:
                        _a = !(_c.sent());
                        _c.label = 2;
                    case 2:
                        if (_a)
                            return [2 /*return*/, "not existent id"];
                        return [4 /*yield*/, this.tagRepository.findTag(tag.name.toUpperCase())];
                    case 3:
                        tagByName = _c.sent();
                        if (!(tag.name && tagByName)) return [3 /*break*/, 5];
                        _b = tag;
                        return [4 /*yield*/, this.tagRepository.findTag(tag.name.toUpperCase())];
                    case 4:
                        _b.id = (_c.sent()).id;
                        _c.label = 5;
                    case 5:
                        if (!!tag.id) return [3 /*break*/, 7];
                        return [4 /*yield*/, this.tagRepository.create({
                                name: tag.name.toUpperCase()
                            })];
                    case 6:
                        newTag = _c.sent();
                        tag.id = newTag.id;
                        _c.label = 7;
                    case 7: return [4 /*yield*/, this.opinionTagRepository.create(opinion_id, tag.id)];
                    case 8:
                        tag = _c.sent();
                        return [2 /*return*/, tag];
                }
            });
        });
    };
    OpinionService.prototype.getAll = function (data, faculty_id, userId) {
        if (userId === void 0) { userId = null; }
        return __awaiter(this, void 0, void 0, function () {
            var opinions, ids, counts, liked;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionRepository.getAll(data, faculty_id)];
                    case 1:
                        opinions = _a.sent();
                        if (!(opinions && opinions.length > 0)) return [3 /*break*/, 5];
                        ids = opinions.map(function (o) { return o.id; });
                        return [4 /*yield*/, this.opinionUsefulRepository.countByOpinionIds(ids)];
                    case 2:
                        counts = _a.sent();
                        if (!userId) return [3 /*break*/, 4];
                        return [4 /*yield*/, this.opinionUsefulRepository.likedByUser(userId, ids)];
                    case 3:
                        liked = _a.sent();
                        return [3 /*break*/, 5];
                    case 4:
                        liked = new Set();
                        _a.label = 5;
                    case 5:
                        if (opinions && opinions.length > 0) {
                            opinions = opinions.map(function (o) {
                                return Object.assign({}, o, {
                                    usefulCount: counts.get(o.id) || 0,
                                    usefulByMe: liked.has(o.id)
                                });
                            });
                        }
                        return [2 /*return*/, opinions];
                }
            });
        });
    };
    OpinionService.prototype.getAllForWeb = function (query) {
        return __awaiter(this, void 0, void 0, function () {
            var subjectIds, subjects, facultadId, _a, total, opinions;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        subjectIds = [];
                        if (!(!query.subject_id && query.faculty_id)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.subjectRepository.getManyByFaculty(+query.faculty_id)];
                    case 1:
                        subjects = _b.sent();
                        subjectIds = subjects.map(function (subject) { return subject.id; });
                        _b.label = 2;
                    case 2:
                        facultadId = query.faculty_id || null;
                        return [4 /*yield*/, this.opinionRepository.getAllForWeb(query, subjectIds || null, facultadId ? +facultadId : null)];
                    case 3:
                        _a = _b.sent(), total = _a.total, opinions = _a.opinions;
                        return [2 /*return*/, {
                                data: opinions.map(function (opinion) { return (0, class_transformer_1.plainToInstance)(OpinionDto_dto_1.OpinionDto, _this.toDto(opinion)); }),
                                meta: {
                                    total_elements: total,
                                    current_page: 1,
                                    per_page: 20,
                                    total_pages: 1,
                                    next_page: null,
                                    previous_page: null
                                }
                            }];
                }
            });
        });
    };
    OpinionService.prototype.getAllForExport = function (data, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var opinions;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionRepository.getAllForExport(data, faculty_id)];
                    case 1:
                        opinions = _a.sent();
                        return [2 /*return*/, opinions];
                }
            });
        });
    };
    OpinionService.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var opinion;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionRepository.getById(id)];
                    case 1:
                        opinion = _a.sent();
                        return [2 /*return*/, opinion];
                }
            });
        });
    };
    OpinionService.prototype.update = function (id, request) {
        return __awaiter(this, void 0, void 0, function () {
            var tags, _a, _i, tags_2, tag, opinion;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        tags = request.tags;
                        delete request.tags;
                        _a = this.deleteTags;
                        return [4 /*yield*/, this.getById(id)];
                    case 1: return [4 /*yield*/, _a.apply(this, [_b.sent()])];
                    case 2:
                        _b.sent();
                        _i = 0, tags_2 = tags;
                        _b.label = 3;
                    case 3:
                        if (!(_i < tags_2.length)) return [3 /*break*/, 6];
                        tag = tags_2[_i];
                        return [4 /*yield*/, this.addTags(tag, id)];
                    case 4:
                        _b.sent();
                        _b.label = 5;
                    case 5:
                        _i++;
                        return [3 /*break*/, 3];
                    case 6: return [4 /*yield*/, this.opinionRepository.update(id, request)];
                    case 7:
                        opinion = _b.sent();
                        if (!opinion)
                            throw new common_1.HttpException("incorrect data", common_1.HttpStatus.BAD_REQUEST);
                        return [2 /*return*/, opinion];
                }
            });
        });
    };
    OpinionService.prototype.deleteTags = function (opinion) {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, opinionTag;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _i = 0, _a = opinion.opinionTags;
                        _b.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 4];
                        opinionTag = _a[_i];
                        return [4 /*yield*/, this.opinionTagRepository["delete"](opinionTag.id)];
                    case 2:
                        _b.sent();
                        _b.label = 3;
                    case 3:
                        _i++;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    OpinionService.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var opinion;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.opinionRepository["delete"](id)];
                    case 1:
                        opinion = _a.sent();
                        return [2 /*return*/, { statusCode: 200, message: "removed" }];
                }
            });
        });
    };
    OpinionService.prototype.toDto = function (opinion) {
        var plain = (0, class_transformer_1.instanceToPlain)(opinion);
        var createdAt;
        if (opinion.created_at && typeof opinion.created_at === 'object' && typeof opinion.created_at.toDate === 'function') {
            createdAt = opinion.created_at.toDate();
        }
        else if (typeof opinion.created_at === 'string' || typeof opinion.created_at === 'number') {
            createdAt = new Date(opinion.created_at);
        }
        else {
            createdAt = new Date(); // fallback para evitar crash
        }
        var now = new Date();
        var diffDays = (now.getTime() - createdAt.getTime()) / (1000 * 60 * 60 * 24);
        plain.isNew = diffDays <= 7;
        return plain;
    };
    OpinionService = __decorate([
        (0, common_1.Injectable)()
    ], OpinionService);
    return OpinionService;
}());
exports.OpinionService = OpinionService;
