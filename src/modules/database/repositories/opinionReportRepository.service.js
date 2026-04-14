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
exports.OpinionReportRepository = void 0;
var common_1 = require("@nestjs/common");
var OpinionReportRepository = /** @class */ (function () {
    function OpinionReportRepository(repo) {
        this.repo = repo;
    }
    OpinionReportRepository.prototype.create = function (opinionId, userId, reason) {
        return __awaiter(this, void 0, void 0, function () {
            var entity;
            return __generator(this, function (_a) {
                entity = this.repo.create({
                    opinion_id: opinionId,
                    user_id: userId,
                    reason: reason
                });
                return [2 /*return*/, this.repo.save(entity)];
            });
        });
    };
    OpinionReportRepository.prototype.findByOpinionAndUser = function (opinionId, userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.repo.findOne({
                        where: { opinion_id: opinionId, user_id: userId }
                    })];
            });
        });
    };
    OpinionReportRepository.prototype.listAggregated = function () {
        return __awaiter(this, void 0, void 0, function () {
            var raw;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.repo
                            .createQueryBuilder("r")
                            .select("r.opinion_id", "opinion_id")
                            .addSelect("COUNT(*)", "count")
                            .addSelect("GROUP_CONCAT(DISTINCT r.reason)", "reasons")
                            .addSelect("MAX(r.created_at)", "last_at")
                            .groupBy("r.opinion_id")
                            .orderBy("last_at", "DESC")
                            .getRawMany()];
                    case 1:
                        raw = _a.sent();
                        return [2 /*return*/, raw.map(function (r) { return ({
                                opinion_id: Number(r.opinion_id),
                                count: Number(r.count),
                                reasons: r.reasons,
                                last_at: r.last_at
                            }); })];
                }
            });
        });
    };
    OpinionReportRepository.prototype.deleteByOpinionId = function (opinionId) {
        return __awaiter(this, void 0, void 0, function () {
            var res;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.repo["delete"]({ opinion_id: opinionId })];
                    case 1:
                        res = _b.sent();
                        return [2 /*return*/, (_a = res.affected) !== null && _a !== void 0 ? _a : 0];
                }
            });
        });
    };
    OpinionReportRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)("OPINION_REPORT_REPOSITORY"))
    ], OpinionReportRepository);
    return OpinionReportRepository;
}());
exports.OpinionReportRepository = OpinionReportRepository;
