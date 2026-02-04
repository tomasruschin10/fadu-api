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
exports.OfferService = void 0;
var common_1 = require("@nestjs/common");
var nestjs_winston_1 = require("@payk/nestjs-winston");
var OfferService = /** @class */ (function () {
    function OfferService(offerRepository, imageRepository, firestorageService, userActionService) {
        this.offerRepository = offerRepository;
        this.imageRepository = imageRepository;
        this.firestorageService = firestorageService;
        this.userActionService = userActionService;
        this.logger = new nestjs_winston_1.WinstonLogger(OfferService_1.name);
    }
    OfferService_1 = OfferService;
    OfferService.prototype.logInfo = function (method, message, data) {
        var timestamp = new Date().toISOString();
        var dataInfo = data ? JSON.stringify(data, null, 2) : 'No additional data';
        var logMessage = "\n[INFO] ".concat(timestamp, " - ").concat(this.constructor.name, ".").concat(method, "\nMessage: ").concat(message, "\nData: ").concat(dataInfo, "\n----------------------------------------");
        this.logger.log(logMessage);
    };
    OfferService.prototype.logError = function (method, message, error, context) {
        var timestamp = new Date().toISOString();
        var errorMessage = error instanceof Error ? error.stack : JSON.stringify(error);
        var contextInfo = context ? JSON.stringify(context, null, 2) : 'No additional context';
        var logMessage = "\n[ERROR] ".concat(timestamp, " - ").concat(this.constructor.name, ".").concat(method, "\nMessage: ").concat(message, "\nError: ").concat(errorMessage, "\nContext: ").concat(contextInfo, "\n----------------------------------------");
        this.logger.error(logMessage);
    };
    OfferService.prototype.create = function (request, files, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var imagesP, images, data, both_dates_present, start_date_is_valid, end_date_is_valid, offer, actionResult, finalOffer, error_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('create', 'Starting offer creation', {
                            userId: request.userId,
                            offerCategoryId: request.offer_category_id,
                            filesCount: (files === null || files === void 0 ? void 0 : files.length) || 0,
                            facultyId: faculty_id
                        });
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 6, , 7]);
                        imagesP = files.map(function (file) { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, this.imageRepository.create(file)];
                                case 1: return [2 /*return*/, _a.sent()];
                            }
                        }); }); });
                        return [4 /*yield*/, Promise.all(imagesP)];
                    case 2:
                        images = _a.sent();
                        this.logInfo('create', 'Images created successfully', {
                            imagesCount: images.length,
                            imageIds: images.map(function (img) { return img.id; })
                        });
                        data = {
                            title: request.title,
                            offer_category_id: request.offer_category_id,
                            career_id: !isNaN(parseInt(request.career_id)) ? parseInt(request.career_id) : null,
                            user_id: request.userId,
                            url: request.url,
                            faculty_id: faculty_id
                        };
                        if (request === null || request === void 0 ? void 0 : request.email) {
                            data.email = request.email;
                        }
                        if (request === null || request === void 0 ? void 0 : request.name) {
                            data.name = request.name;
                        }
                        if (request === null || request === void 0 ? void 0 : request.description) {
                            data.description = request.description;
                        }
                        if (request === null || request === void 0 ? void 0 : request.partner_id) {
                            data.partner_id = request.partner_id;
                        }
                        if (request === null || request === void 0 ? void 0 : request.company) {
                            data.company = request.company;
                        }
                        if (request === null || request === void 0 ? void 0 : request.phone) {
                            data.phone = request.phone;
                        }
                        if (request === null || request === void 0 ? void 0 : request.order) {
                            data.order = request.order;
                        }
                        both_dates_present = (request === null || request === void 0 ? void 0 : request.start_date) && (request === null || request === void 0 ? void 0 : request.end_date);
                        if (both_dates_present) {
                            start_date_is_valid = this.isValidDate(request.start_date);
                            end_date_is_valid = this.isValidDate(request.end_date);
                            this.logInfo('create', 'Validating dates', {
                                startDate: request.start_date,
                                endDate: request.end_date,
                                startDateValid: start_date_is_valid,
                                endDateValid: end_date_is_valid
                            });
                            if (start_date_is_valid && end_date_is_valid) {
                                data.start_date = request.start_date;
                                data.end_date = request.end_date;
                            }
                            else {
                                this.logError('create', 'Invalid date format', null, {
                                    startDate: request.start_date,
                                    endDate: request.end_date
                                });
                                throw new common_1.HttpException('Formato de fechas invalido', common_1.HttpStatus.BAD_REQUEST);
                            }
                        }
                        this.logInfo('create', 'Creating offer in repository', { offerData: data });
                        return [4 /*yield*/, this.offerRepository.create(data, images)];
                    case 3:
                        offer = _a.sent();
                        if (!offer) {
                            this.logError('create', 'Offer creation failed - repository returned null/undefined', null, { data: data });
                            throw new common_1.BadRequestException(["incorrect data"]);
                        }
                        this.logInfo('create', 'Offer created successfully', {
                            offerId: offer.id,
                            offerTitle: offer.title
                        });
                        this.logInfo('create', 'Checking user action for UPLOAD_RESOURCE', { userId: request.userId });
                        return [4 /*yield*/, this.userActionService.checkAndCreateAction('UPLOAD_RESOURCE', request.userId)];
                    case 4:
                        actionResult = _a.sent();
                        this.logInfo('create', 'User action processed', {
                            userId: request.userId,
                            actionCreated: actionResult.created,
                            actionDetails: actionResult.created ? actionResult.action : actionResult.message
                        });
                        return [4 /*yield*/, this.getById(offer.id)];
                    case 5:
                        finalOffer = _a.sent();
                        this.logInfo('create', 'Offer creation completed successfully', {
                            offerId: finalOffer.id,
                            offerTitle: finalOffer.title
                        });
                        return [2 /*return*/, finalOffer];
                    case 6:
                        error_1 = _a.sent();
                        this.logError('create', 'Error during offer creation', error_1, {
                            userId: request.userId,
                            offerCategoryId: request.offer_category_id,
                            filesCount: (files === null || files === void 0 ? void 0 : files.length) || 0
                        });
                        throw error_1;
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    OfferService.prototype.getAll = function (career, search, onlyAvailable) {
        return __awaiter(this, void 0, void 0, function () {
            var offers;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerRepository.getAll(career, search, onlyAvailable)];
                    case 1:
                        offers = _a.sent();
                        return [2 /*return*/, offers];
                }
            });
        });
    };
    OfferService.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var offer;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerRepository.getById(id)];
                    case 1:
                        offer = _a.sent();
                        return [2 /*return*/, offer];
                }
            });
        });
    };
    OfferService.prototype.updateOfferApprovedStatus = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var offer, updateData;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerRepository.getById(id)];
                    case 1:
                        offer = (_a.sent());
                        updateData = { approved: !offer.approved };
                        console.log(offer, updateData);
                        return [4 /*yield*/, this.offerRepository.update(id, updateData)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferService.prototype.update = function (id, request, file) {
        return __awaiter(this, void 0, void 0, function () {
            var offer;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerRepository.update(id, request)];
                    case 1:
                        offer = _a.sent();
                        if (!file) return [3 /*break*/, 4];
                        return [4 /*yield*/, this.deleteFirebase(offer.image_id)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.imageRepository.update(offer.image_id, file)];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4: return [4 /*yield*/, this.getById(offer.id)];
                    case 5: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    OfferService.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var offer;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerRepository["delete"](id)];
                    case 1:
                        offer = _a.sent();
                        return [4 /*yield*/, this.deleteFirebase(offer.image_id)];
                    case 2:
                        _a.sent();
                        // await this.imageRepository.delete(offer.image_id);
                        return [2 /*return*/];
                }
            });
        });
    };
    OfferService.prototype.getWorkOffers = function (career, search, onlyAvailable) {
        return __awaiter(this, void 0, void 0, function () {
            var offers;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerRepository.getWorkOffers(career, search, onlyAvailable)];
                    case 1:
                        offers = _a.sent();
                        return [2 /*return*/, offers];
                }
            });
        });
    };
    OfferService.prototype.getCourseOffers = function (career, search) {
        return __awaiter(this, void 0, void 0, function () {
            var offers;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerRepository.getCourseOffers(career, search)];
                    case 1:
                        offers = _a.sent();
                        return [2 /*return*/, offers];
                }
            });
        });
    };
    OfferService.prototype.getAdminCourseOffers = function (search) {
        return __awaiter(this, void 0, void 0, function () {
            var offers;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerRepository.getAllCourseOffers(search)];
                    case 1:
                        offers = _a.sent();
                        return [2 /*return*/, offers];
                }
            });
        });
    };
    OfferService.prototype.getAdminWorkOffers = function (search) {
        return __awaiter(this, void 0, void 0, function () {
            var offers;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerRepository.getAdminWorkOffers(search)];
                    case 1:
                        offers = _a.sent();
                        return [2 /*return*/, offers];
                }
            });
        });
    };
    OfferService.prototype.getAdminAll = function (search, faculty_id) {
        return __awaiter(this, void 0, void 0, function () {
            var offers;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.offerRepository.getAdminAll(search, faculty_id)];
                    case 1:
                        offers = _a.sent();
                        return [2 /*return*/, offers];
                }
            });
        });
    };
    OfferService.prototype.deleteFirebase = function (image_id) {
        return __awaiter(this, void 0, void 0, function () {
            var image, _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.imageRepository.getById(image_id)];
                    case 1:
                        image = _b.sent();
                        if (!image) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.firestorageService.remove(image.name)];
                    case 2:
                        _a = _b.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        _a = null;
                        _b.label = 4;
                    case 4:
                        _a;
                        return [2 /*return*/, true];
                }
            });
        });
    };
    OfferService.prototype.isValidDate = function (dateString) {
        var regex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateString.match(regex))
            return false;
        var date = new Date(dateString);
        var timestamp = date.getTime();
        if (typeof timestamp !== 'number' || Number.isNaN(timestamp))
            return false;
        return date.toISOString().startsWith(dateString);
    };
    var OfferService_1;
    OfferService = OfferService_1 = __decorate([
        (0, common_1.Injectable)()
    ], OfferService);
    return OfferService;
}());
exports.OfferService = OfferService;
