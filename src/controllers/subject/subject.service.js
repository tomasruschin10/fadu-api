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
exports.SubjectService = void 0;
var common_1 = require("@nestjs/common");
var SubjectService = /** @class */ (function () {
    function SubjectService(subjectCategoryRepository, subjectRepository, subjectParentRepository) {
        this.subjectCategoryRepository = subjectCategoryRepository;
        this.subjectRepository = subjectRepository;
        this.subjectParentRepository = subjectParentRepository;
    }
    SubjectService.prototype.create = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var created, _i, _a, dataItem, subjectParents, body, subject, error_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        created = [];
                        if (!Array.isArray(request.data)) {
                            throw new Error('Invalid data format. "data" should be an array.');
                        }
                        _i = 0, _a = request.data;
                        _b.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 6];
                        dataItem = _a[_i];
                        subjectParents = [];
                        body = {
                            name: dataItem.name,
                            subject_category_id: dataItem.subject_category_id,
                            info: dataItem.info,
                            url: dataItem.url,
                            selective: dataItem.selective,
                            selectiveSubjects: dataItem.selectiveSubjects,
                            chairs: dataItem.chairs,
                            conditions: dataItem.conditions,
                            label: dataItem.label,
                            prefix: dataItem.prefix,
                            points: dataItem.points,
                            department: dataItem.department
                        };
                        _b.label = 2;
                    case 2:
                        _b.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, this.subjectRepository.create(body)];
                    case 3:
                        subject = _b.sent();
                        created.push(subject);
                        return [3 /*break*/, 5];
                    case 4:
                        error_1 = _b.sent();
                        console.error("ERROR: ", error_1);
                        return [3 /*break*/, 5];
                    case 5:
                        _i++;
                        return [3 /*break*/, 1];
                    case 6: return [2 /*return*/, { statusCode: common_1.HttpStatus.OK, message: created }];
                }
            });
        });
    };
    SubjectService.prototype.createMany = function (subjects) {
        return __awaiter(this, void 0, void 0, function () {
            var subjectParentsMap, subjectsToCreate, createdSubjects;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        subjectParentsMap = new Map(subjects.map(function (subject) { return [subject.name, subject.subjectParent.map(function (el) { return (__assign(__assign({}, el), { subject_id: 0 })); }) || []]; }));
                        subjectsToCreate = subjects.map(function (subject) { return (__assign(__assign({}, subject), { subjectParent: [] })); });
                        return [4 /*yield*/, this.subjectRepository.createMany(subjectsToCreate)];
                    case 1:
                        createdSubjects = _a.sent();
                        return [4 /*yield*/, this.createSubjectParents(createdSubjects, subjectParentsMap)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, this.subjectRepository.getManyByIds(createdSubjects.map(function (s) { return s.id; }))];
                }
            });
        });
    };
    SubjectService.prototype.getAll = function (career) {
        return __awaiter(this, void 0, void 0, function () {
            var subjects;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectRepository.getAll(career)];
                    case 1:
                        subjects = _a.sent();
                        return [2 /*return*/, subjects];
                }
            });
        });
    };
    SubjectService.prototype.getMany = function () {
        return __awaiter(this, void 0, void 0, function () {
            var subjects;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectRepository.getMany()];
                    case 1:
                        subjects = _a.sent();
                        return [2 /*return*/, subjects];
                }
            });
        });
    };
    SubjectService.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var subject;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectRepository.getById(id)];
                    case 1:
                        subject = _a.sent();
                        return [2 /*return*/, subject];
                }
            });
        });
    };
    SubjectService.prototype.update = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var created, i, subject, subjectParents, body, _i, _a, parent_1, _b, subjectParents_1, subjectParent;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        created = [];
                        i = 0;
                        _c.label = 1;
                    case 1:
                        if (!(i < request.data.length)) return [3 /*break*/, 12];
                        subject = void 0;
                        subjectParents = [];
                        body = {
                            name: request.data[i].name,
                            subject_category_id: request.data[i].subject_category_id,
                            info: request.data[i].info,
                            url: request.data[i].url,
                            selective: request.data[i].selective,
                            selectiveSubjects: request.data[i].selectiveSubjects,
                            chairs: request.data[i].chairs,
                            label: request.data[i].label,
                            prefix: request.data[i].prefix,
                            conditions: request.data[i].conditions,
                            points: request.data[i].points,
                            department: request.data[i].department
                        };
                        if (request.data[i].subjectParent && request.data[i].subjectParent.length > 0) {
                            for (_i = 0, _a = request.data[i].subjectParent; _i < _a.length; _i++) {
                                parent_1 = _a[_i];
                                subjectParents.push(parent_1);
                            }
                        }
                        if (!request.data[i].id) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.subjectRepository.update(request.data[i].id, body)];
                    case 2:
                        subject = _c.sent();
                        return [3 /*break*/, 5];
                    case 3: return [4 /*yield*/, this.subjectRepository.create(body)];
                    case 4:
                        subject = _c.sent();
                        _c.label = 5;
                    case 5: return [4 /*yield*/, this.subjectParentRepository.deleteAllBySubjectId(subject.id)];
                    case 6:
                        _c.sent();
                        _b = 0, subjectParents_1 = subjectParents;
                        _c.label = 7;
                    case 7:
                        if (!(_b < subjectParents_1.length)) return [3 /*break*/, 10];
                        subjectParent = subjectParents_1[_b];
                        return [4 /*yield*/, this.subjectParentRepository.create({
                                subject_id: subject.id,
                                subject_parent_id: subjectParent.subject_parent_id,
                                orCorrelative: subjectParent.orCorrelative
                            })];
                    case 8:
                        _c.sent();
                        _c.label = 9;
                    case 9:
                        _b++;
                        return [3 /*break*/, 7];
                    case 10:
                        created.push(subject);
                        _c.label = 11;
                    case 11:
                        i++;
                        return [3 /*break*/, 1];
                    case 12: return [4 /*yield*/, this.subjectRepository.deleteMany(request.deleteData)];
                    case 13:
                        _c.sent();
                        return [2 /*return*/, { created: created }];
                }
            });
        });
    };
    SubjectService.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var subject;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectRepository["delete"](id)];
                    case 1:
                        subject = _a.sent();
                        return [2 /*return*/, { statusCode: 200, message: "removed" }];
                }
            });
        });
    };
    SubjectService.prototype.createSubjectParents = function (createdSubjects, subjectParentsMap) {
        return __awaiter(this, void 0, void 0, function () {
            var _i, createdSubjects_1, createdSubject, parents, _a, parents_1, parent_2;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _i = 0, createdSubjects_1 = createdSubjects;
                        _b.label = 1;
                    case 1:
                        if (!(_i < createdSubjects_1.length)) return [3 /*break*/, 6];
                        createdSubject = createdSubjects_1[_i];
                        parents = subjectParentsMap.get(createdSubject.name) || [];
                        _a = 0, parents_1 = parents;
                        _b.label = 2;
                    case 2:
                        if (!(_a < parents_1.length)) return [3 /*break*/, 5];
                        parent_2 = parents_1[_a];
                        return [4 /*yield*/, this.subjectParentRepository.create({
                                subject_id: createdSubject.id,
                                subject_parent_id: parent_2.subject_parent_id,
                                orCorrelative: parent_2.orCorrelative || [] // Usamos el orCorrelative del DTO o un array vacío por defecto
                            })];
                    case 3:
                        _b.sent();
                        _b.label = 4;
                    case 4:
                        _a++;
                        return [3 /*break*/, 2];
                    case 5:
                        _i++;
                        return [3 /*break*/, 1];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    SubjectService.prototype.editOne = function (subjectId, payload) {
        return __awaiter(this, void 0, void 0, function () {
            var subject;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectRepository.getById(subjectId)];
                    case 1:
                        subject = _a.sent();
                        Object.assign(subject, payload);
                        return [4 /*yield*/, this.subjectRepository.update(subjectId, subject)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, subject];
                }
            });
        });
    };
    SubjectService = __decorate([
        (0, common_1.Injectable)()
    ], SubjectService);
    return SubjectService;
}());
exports.SubjectService = SubjectService;
