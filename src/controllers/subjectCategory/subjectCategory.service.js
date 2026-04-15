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
exports.SubjectCategoryService = void 0;
var common_1 = require("@nestjs/common");
var SubjectCategoryService = /** @class */ (function () {
    function SubjectCategoryService(subjectCategoryRepository, userSubjectRepository, careerRepository) {
        this.subjectCategoryRepository = subjectCategoryRepository;
        this.userSubjectRepository = userSubjectRepository;
        this.careerRepository = careerRepository;
    }
    SubjectCategoryService.prototype.create = function (body) {
        return __awaiter(this, void 0, void 0, function () {
            var subjectCategory;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectCategoryRepository.create(body)];
                    case 1:
                        subjectCategory = _a.sent();
                        if (!subjectCategory)
                            throw new common_1.BadRequestException(['incorrect data']);
                        return [2 /*return*/, subjectCategory];
                }
            });
        });
    };
    SubjectCategoryService.prototype.getAll = function (data, id) {
        return __awaiter(this, void 0, void 0, function () {
            var subjectCategorys, limits, career, studentRes;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectCategoryRepository.getAll(id)];
                    case 1:
                        subjectCategorys = _a.sent();
                        limits = null;
                        if (!id) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.careerRepository.getById(id)["catch"](function () { return null; })];
                    case 2:
                        career = _a.sent();
                        limits = (career && career.limits) ? career.limits : null;
                        _a.label = 3;
                    case 3:
                        if (!(data.userData.userRole && data.userData.userRole[0] && data.userData.userRole[0].role_id == 2)) return [3 /*break*/, 5];
                        return [4 /*yield*/, this.addStudentExtraInfo(data.userData, subjectCategorys)];
                    case 4:
                        studentRes = _a.sent();
                        return [2 /*return*/, Object.assign({ limits: limits }, studentRes)];
                    case 5: return [2 /*return*/, { limits: limits, data: subjectCategorys }];
                }
            });
        });
    };
    SubjectCategoryService.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var subjectCategory;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectCategoryRepository.getById(id)];
                    case 1:
                        subjectCategory = _a.sent();
                        return [2 /*return*/, subjectCategory];
                }
            });
        });
    };
    SubjectCategoryService.prototype.update = function (id, request) {
        return __awaiter(this, void 0, void 0, function () {
            var subjectCategory, payload, updatedSubjectCategory;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectCategoryRepository.getById(id)];
                    case 1:
                        subjectCategory = _a.sent();
                        payload = Object.assign(subjectCategory, request);
                        return [4 /*yield*/, this.subjectCategoryRepository.update(id, payload)];
                    case 2:
                        updatedSubjectCategory = _a.sent();
                        return [2 /*return*/, updatedSubjectCategory];
                }
            });
        });
    };
    SubjectCategoryService.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var subjectCategory;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.subjectCategoryRepository["delete"](id)];
                    case 1:
                        subjectCategory = _a.sent();
                        return [2 /*return*/, { statusCode: 200, message: 'removed' }];
                }
            });
        });
    };
    SubjectCategoryService.prototype.addStudentExtraInfo = function (userData, data) {
        return __awaiter(this, void 0, void 0, function () {
            var res, on, points, count, total, userSubjects, i, cat, category, allFinished, _loop_1, j;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        res = { data: [], total: null, on: null, prom: null, count: null };
                        on = 0;
                        points = 0;
                        count = 0;
                        total = 0;
                        return [4 /*yield*/, this.userSubjectRepository.getAll(userData.id, userData.career_id)];
                    case 1:
                        userSubjects = _a.sent();
                        for (i = 0; i < data.length; i++) {
                            cat = data[i];
                            category = {
                                id: cat.id,
                                name: cat.name,
                                description: cat.description,
                                career_id: cat.career_id,
                                subject: [],
                                available: cat.available || i == 0
                            };
                            allFinished = true;
                            _loop_1 = function (j) {
                                var sub = cat.subject[j];
                                var userSub = userSubjects.find(function (a) { return a.subject_id == sub.id; });
                                var subjectCompleted = true;
                                var subject = {
                                    id: sub.id,
                                    name: sub.name,
                                    prefix: sub.prefix,
                                    info: sub.info,
                                    selective: sub.selective,
                                    selectiveSubjects: sub.selectiveSubjects,
                                    chairs: sub.chairs,
                                    conditions: sub.conditions,
                                    label: sub.label,
                                    points: sub.points,
                                    department: sub.department,
                                    subject_category_id: sub.subject_category_id,
                                    opinionsCount: sub.opinionsCount,
                                    available: false,
                                    completed: false,
                                    userSubject: null,
                                    subjectParents: []
                                };
                                total++;
                                // Set userSubject data
                                if (userSub) {
                                    subject.userSubject = {
                                        id: userSub.id,
                                        user_id: userSub.user_id,
                                        subject_id: userSub.subject_id,
                                        score: userSub.score,
                                        finish: userSub.finish,
                                        extra_score: userSub.extra_score,
                                        status: userSub.status,
                                        chair: userSub.chair
                                    };
                                    if (subject.userSubject.score) {
                                        points += subject.userSubject.score;
                                        count++;
                                    }
                                    if (subject.userSubject.score >= 4) {
                                        on++;
                                        subject.completed = true;
                                    }
                                    else {
                                        subjectCompleted = false;
                                    }
                                }
                                else {
                                    subjectCompleted = false;
                                }
                                // Apply subject parents and orCorrelative conditions
                                if (i == 0 && sub.subjectParent.length == 0) {
                                    subject.available = true;
                                }
                                else {
                                    var allParentsCompleted = true;
                                    var _loop_2 = function (parent_1) {
                                        var userParentSub = userSubjects.find(function (a) { return a.subject_id == parent_1.parent.id; });
                                        var parentCompleted = true;
                                        if (!userParentSub || userParentSub.score < 4) {
                                            parentCompleted = false;
                                            subjectCompleted = false;
                                            allParentsCompleted = false;
                                        }
                                        // Handle orCorrelative within each parent
                                        var orCorrelatives = [];
                                        if (parent_1.orCorrelative && parent_1.orCorrelative.length > 0) {
                                            var allOrCorrelativesCompleted = true;
                                            var _loop_3 = function (corId) {
                                                var userCorSub = userSubjects.find(function (a) { return a.subject_id == corId; });
                                                var corCompleted = true;
                                                if (!userCorSub || userCorSub.score < 4) {
                                                    corCompleted = false;
                                                    allOrCorrelativesCompleted = false;
                                                }
                                                orCorrelatives.push({
                                                    id: corId,
                                                    completed: corCompleted
                                                });
                                            };
                                            for (var _c = 0, _d = parent_1.orCorrelative; _c < _d.length; _c++) {
                                                var corId = _d[_c];
                                                _loop_3(corId);
                                            }
                                            if (!allOrCorrelativesCompleted) {
                                                parentCompleted = false;
                                                allParentsCompleted = false;
                                            }
                                        }
                                        subject.subjectParents.push({
                                            id: parent_1.parent.id,
                                            name: parent_1.parent.name,
                                            completed: parentCompleted,
                                            orCorrelative: orCorrelatives
                                        });
                                    };
                                    for (var _i = 0, _b = sub.subjectParent; _i < _b.length; _i++) {
                                        var parent_1 = _b[_i];
                                        _loop_2(parent_1);
                                    }
                                    subject.available = !!(allParentsCompleted);
                                }
                                category.subject.push(subject);
                                if (!subjectCompleted) {
                                    allFinished = false;
                                }
                            };
                            for (j = 0; j < cat.subject.length; j++) {
                                _loop_1(j);
                            }
                            if (allFinished && data[i + 1]) {
                                data[i + 1]['available'] = true;
                            }
                            res.data.push(category);
                        }
                        if (points && count) {
                            res.prom = parseFloat((points / count).toFixed(2));
                        }
                        res.total = total;
                        res.on = on;
                        res.count = count;
                        return [2 /*return*/, res];
                }
            });
        });
    };
    SubjectCategoryService = __decorate([
        (0, common_1.Injectable)()
    ], SubjectCategoryService);
    return SubjectCategoryService;
}());
exports.SubjectCategoryService = SubjectCategoryService;
