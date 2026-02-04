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
exports.PaidBannerService = void 0;
var common_1 = require("@nestjs/common");
var paidBanner_response_dto_1 = require("./dto/paidBanner-response.dto");
var class_transformer_1 = require("class-transformer");
var PaidBannerService = /** @class */ (function () {
    function PaidBannerService(paidBannerRepository, imageRepository) {
        this.paidBannerRepository = paidBannerRepository;
        this.imageRepository = imageRepository;
        this.logger = new common_1.Logger(PaidBannerService_1.name);
    }
    PaidBannerService_1 = PaidBannerService;
    PaidBannerService.prototype.logInfo = function (method, message, data) {
        var timestamp = new Date().toISOString();
        var dataInfo = data ? JSON.stringify(data, null, 2) : 'No additional data';
        var logMessage = "\n[INFO] ".concat(timestamp, " - ").concat(this.constructor.name, ".").concat(method, "\nMessage: ").concat(message, "\nData: ").concat(dataInfo, "\n----------------------------------------");
        this.logger.log(logMessage);
    };
    PaidBannerService.prototype.logError = function (method, message, error, context) {
        var timestamp = new Date().toISOString();
        var errorMessage = error instanceof Error ? error.stack : JSON.stringify(error);
        var contextInfo = context ? JSON.stringify(context, null, 2) : 'No additional context';
        var logMessage = "\n[ERROR] ".concat(timestamp, " - ").concat(PaidBannerService_1.name, ".").concat(method, "\nMessage: ").concat(message, "\nError: ").concat(errorMessage, "\nContext: ").concat(contextInfo, "\n----------------------------------------");
        this.logger.error(logMessage);
    };
    PaidBannerService.prototype.toDto = function (paidBanner) {
        return (0, class_transformer_1.plainToClass)(paidBanner_response_dto_1.PaidBannerResponseDto, paidBanner, { excludeExtraneousValues: true });
    };
    PaidBannerService.prototype.getAllPaidBanners = function (facultyId) {
        return __awaiter(this, void 0, void 0, function () {
            var paidBanners;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('getAllPaidBanners', 'Fetching all paid banners', { facultyId: facultyId });
                        return [4 /*yield*/, this.paidBannerRepository.findAll(facultyId)];
                    case 1:
                        paidBanners = _a.sent();
                        return [2 /*return*/, paidBanners.map(function (paidBanner) { return _this.toDto(paidBanner); })];
                }
            });
        });
    };
    PaidBannerService.prototype.getPaidBannerById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var paidBanner;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('getPaidBannerById', 'Fetching paid banner by ID', { id: id });
                        return [4 /*yield*/, this.paidBannerRepository.findOneById(id)];
                    case 1:
                        paidBanner = _a.sent();
                        if (!paidBanner) {
                            throw new common_1.NotFoundException("Paid banner with ID \"".concat(id, "\" not found"));
                        }
                        return [2 /*return*/, this.toDto(paidBanner)];
                }
            });
        });
    };
    PaidBannerService.prototype.getPaidBannersByFacultyAndCareer = function (facultyId, careerId, location) {
        return __awaiter(this, void 0, void 0, function () {
            var paidBanners;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('getPaidBannersByFacultyAndCareer', 'Fetching paid banners by faculty and career', { facultyId: facultyId, careerId: careerId });
                        return [4 /*yield*/, this.paidBannerRepository.findBannersByFacultyAndCareer(facultyId, careerId, location)];
                    case 1:
                        paidBanners = _a.sent();
                        return [2 /*return*/, paidBanners.map(function (paidBanner) { return _this.toDto(paidBanner); })];
                }
            });
        });
    };
    PaidBannerService.prototype.deletePaidBanner = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('deletePaidBanner', 'Deleting paid banner by ID', { id: id });
                        return [4 /*yield*/, this.paidBannerRepository["delete"](id)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PaidBannerService.prototype.createPaidBanner = function (PayloadPaidBanner, image) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, createdBanner;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        this.logInfo('createPaidBanner', 'Creating new paid banner', PayloadPaidBanner);
                        if (!image) return [3 /*break*/, 2];
                        _a = PayloadPaidBanner;
                        return [4 /*yield*/, this.imageRepository.create(image)];
                    case 1:
                        _a.image_id = (_b.sent()).id;
                        return [3 /*break*/, 3];
                    case 2:
                        PayloadPaidBanner.image_id = null;
                        _b.label = 3;
                    case 3: return [4 /*yield*/, this.paidBannerRepository.create(PayloadPaidBanner)];
                    case 4:
                        createdBanner = _b.sent();
                        return [2 /*return*/, this.toDto(createdBanner)];
                }
            });
        });
    };
    PaidBannerService.prototype.updatePaidBanner = function (id, updatePayloadPaidBanner, image) {
        return __awaiter(this, void 0, void 0, function () {
            var originalPaidBanner, _a, updatedBanner;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        this.logInfo('updatePaidBanner', 'Updating paid banner by ID', { id: id });
                        return [4 /*yield*/, this.paidBannerRepository.findOneById(id)];
                    case 1:
                        originalPaidBanner = _b.sent();
                        if (!image) return [3 /*break*/, 3];
                        _a = updatePayloadPaidBanner;
                        return [4 /*yield*/, this.imageRepository.create(image)];
                    case 2:
                        _a.image_id = (_b.sent()).id;
                        return [3 /*break*/, 4];
                    case 3:
                        updatePayloadPaidBanner.image_id = originalPaidBanner.image_id;
                        _b.label = 4;
                    case 4: return [4 /*yield*/, this.paidBannerRepository.update(id, updatePayloadPaidBanner)];
                    case 5:
                        updatedBanner = _b.sent();
                        return [2 /*return*/, this.toDto(updatedBanner)];
                }
            });
        });
    };
    var PaidBannerService_1;
    PaidBannerService = PaidBannerService_1 = __decorate([
        (0, common_1.Injectable)()
    ], PaidBannerService);
    return PaidBannerService;
}());
exports.PaidBannerService = PaidBannerService;
