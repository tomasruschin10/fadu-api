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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
exports.__esModule = true;
exports.UserSubjectService = void 0;
var common_1 = require("@nestjs/common");
var UserSubjectService = /** @class */ (function () {
    function UserSubjectService(userSubjectRepository, subjectRepository, subjectParentRepository, userActionService) {
        this.userSubjectRepository = userSubjectRepository;
        this.subjectRepository = subjectRepository;
        this.subjectParentRepository = subjectParentRepository;
        this.userActionService = userActionService;
    }
    UserSubjectService.prototype.create = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var userSubject;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (request.score && request.score != 0) {
                            request.finish = 1;
                            request.status = 'approved';
                        }
                        else if (!request.status) {
                            request.status = 'in_progress';
                        }
                        return [4 /*yield*/, this.userSubjectRepository.create(request)];
                    case 1:
                        userSubject = _a.sent();
                        if (!userSubject)
                            throw new common_1.BadRequestException(['incorrect data']);
                        if (!(request.status === 'approved')) return [3 /*break*/, 4];
                        return [4 /*yield*/, this.userActionService.checkAndCreateAction("ADD_SUBJECT_NOTE", userSubject.user_id, userSubject.subject_id)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.userActionService.checkIfYearIsCompleteAndCreateAction(userSubject.user_id, userSubject.subject_id)];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4:
                        return [2 /*return*/, userSubject];
                }
            });
        });
    };
    UserSubjectService.prototype.getAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            var userSubjects;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userSubjectRepository.getAll()];
                    case 1:
                        userSubjects = _a.sent();
                        return [2 /*return*/, userSubjects];
                }
            });
        });
    };
    UserSubjectService.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var userSubject;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userSubjectRepository.getById(id)];
                    case 1:
                        userSubject = _a.sent();
                        return [2 /*return*/, userSubject];
                }
            });
        });
    };
    UserSubjectService.prototype.update = function (id, request) {
        return __awaiter(this, void 0, void 0, function () {
            var userSubject;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (request.score && request.score != 0) {
                            request.finish = 1;
                            request.status = 'approved';
                        }
                        return [4 /*yield*/, this.userSubjectRepository.update(id, request)];
                    case 1:
                        userSubject = _a.sent();
                        return [2 /*return*/, userSubject];
                }
            });
        });
    };
    UserSubjectService.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var userSubject;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userSubjectRepository["delete"](id)];
                    case 1:
                        userSubject = _a.sent();
                        return [2 /*return*/, { statusCode: 200, message: 'removed' }];
                }
            });
        });
    };
    UserSubjectService.prototype.checkParent = function (user_id, subject_id) {
        return __awaiter(this, void 0, void 0, function () {
            var subjects;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getSubjectsAndParents(user_id, [subject_id])];
                    case 1:
                        subjects = _a.sent();
                        return [2 /*return*/, subjects];
                }
            });
        });
    };
    UserSubjectService.prototype.getSubjectsAndParents = function (user_id, subject_ids) {
        return __awaiter(this, void 0, void 0, function () {
            var parentDependencies, parent_dependencies_ids, userSubjects, userSubjectsIds, subjects, parentSubjects, test;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.all(subject_ids.map(function (id) { return _this.subjectParentRepository.getAllParentDependencies(id); })).then(function (results) { return results.flat(); })];
                    case 1:
                        parentDependencies = _a.sent();
                        parent_dependencies_ids = parentDependencies.map(function (item) { return item.subject_id; });
                        return [4 /*yield*/, this.userSubjectRepository.checkIdsAndUser(user_id, parent_dependencies_ids)];
                    case 2:
                        userSubjects = _a.sent();
                        userSubjectsIds = userSubjects.map(function (item) { return item.subject_id; });
                        return [4 /*yield*/, this.subjectRepository.getByIds(userSubjectsIds)];
                    case 3:
                        subjects = _a.sent();
                        // If there are no more parent dependencies, return the subjects
                        if (parent_dependencies_ids.length === 0) {
                            return [2 /*return*/, subjects];
                        }
                        return [4 /*yield*/, this.getSubjectsAndParents(user_id, parent_dependencies_ids)];
                    case 4:
                        parentSubjects = _a.sent();
                        test = subjects.map(function (subject) {
                            return __assign(__assign({}, subject), { parent: parentSubjects.filter(function (parent) { return parent_dependencies_ids.includes(subject.id); }) }); // subject.parents = parentSubjects.filter(parent => parent_dependencies_ids.includes(subject.id));
                        });
                        return [2 /*return*/, test];
                }
            });
        });
    };
    UserSubjectService.prototype.deleteWithParents = function (user_id, subject_id) {
        return __awaiter(this, void 0, void 0, function () {
            var subjects, idsArray;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getSubjectsAndParents(user_id, [subject_id])];
                    case 1:
                        subjects = _a.sent();
                        idsArray = subjects.reduce(function (acc, subject) {
                            acc.push(subject.id);
                            subject.parent.forEach(function (parent) { return acc.push(parent.id); });
                            return acc;
                        }, []);
                        return [4 /*yield*/, this.userSubjectRepository.deleteByIds(user_id, __spreadArray(__spreadArray([], idsArray, true), [subject_id], false))];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, { statusCode: 200, message: 'removed' }];
                }
            });
        });
    };
    UserSubjectService = __decorate([
        (0, common_1.Injectable)()
    ], UserSubjectService);
    return UserSubjectService;
}());
exports.UserSubjectService = UserSubjectService;
