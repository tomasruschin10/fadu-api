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
exports.EventRepository = void 0;
var common_1 = require("@nestjs/common");
var typeorm_1 = require("typeorm");
var moment = require("moment-timezone");
var event_entity_1 = require("../../../models/event.entity");
var event_response_dto_1 = require("../../../controllers/event/dto/event-response.dto");
var class_transformer_1 = require("class-transformer");
var EventRepository = /** @class */ (function () {
    function EventRepository(eventRepository, sharedService, careerRepository) {
        this.eventRepository = eventRepository;
        this.sharedService = sharedService;
        this.careerRepository = careerRepository;
    }
    EventRepository.prototype.getAllEvents = function (page, per_page, faculty_id, career_id) {
        return __awaiter(this, void 0, void 0, function () {
            var offset, query, filtersQueries, filtersValues, queryResult, data, filters;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        offset = (parseInt(page) - 1) * parseInt(per_page);
                        query = this.eventRepository.createQueryBuilder('e')
                            .leftJoinAndSelect('e.career', 'career')
                            .orderBy('e.date', 'DESC')
                            .skip(offset)
                            .take(parseInt(per_page));
                        filtersQueries = [];
                        filtersValues = {};
                        if (career_id) {
                            filtersQueries.push('e.career = :careerId');
                            filtersValues['careerId'] = career_id;
                            query.where(filtersQueries.join(' AND '), filtersValues);
                        }
                        if (faculty_id) {
                            filtersQueries.push('e.faculty_id = :facultyId');
                            filtersValues['facultyId'] = faculty_id;
                        }
                        return [4 /*yield*/, query.getMany()];
                    case 1:
                        queryResult = _a.sent();
                        data = (0, class_transformer_1.plainToInstance)(event_response_dto_1.EventResponseDto, queryResult);
                        filters = { filtersQueries: filtersQueries, filtersValues: filtersValues };
                        return [4 /*yield*/, this.sharedService.formatPagination(page, per_page, data, this.eventRepository, filters)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    EventRepository.prototype.getEventById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var event;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.eventRepository.findOne(id, { relations: ['career'] })];
                    case 1:
                        event = _a.sent();
                        if (!event) {
                            throw new common_1.HttpException('Event not found', common_1.HttpStatus.NOT_FOUND);
                        }
                        return [2 /*return*/, (0, class_transformer_1.plainToInstance)(event_response_dto_1.EventResponseDto, event)];
                }
            });
        });
    };
    EventRepository.prototype.createEvent = function (eventData) {
        return __awaiter(this, void 0, void 0, function () {
            var event, career;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        event = new event_entity_1.Event();
                        // Copiamos todos los campos excepto careerId
                        Object.assign(event, __assign(__assign({}, eventData), { career: null }));
                        if (!eventData.careerId) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.careerRepository.getById(eventData.careerId)];
                    case 1:
                        career = _a.sent();
                        event.career = career;
                        _a.label = 2;
                    case 2: return [4 /*yield*/, this.eventRepository.save(event)];
                    case 3:
                        _a.sent();
                        if (!event.career) return [3 /*break*/, 5];
                        return [4 /*yield*/, this.eventRepository.findOne(event.id, { relations: ['career'] })];
                    case 4:
                        event = _a.sent();
                        _a.label = 5;
                    case 5: return [2 /*return*/, (0, class_transformer_1.plainToInstance)(event_response_dto_1.EventResponseDto, event)];
                }
            });
        });
    };
    EventRepository.prototype.updateEvent = function (id, eventData) {
        return __awaiter(this, void 0, void 0, function () {
            var event, career, updatedEvent;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.eventRepository.findOne(id, { relations: ['career'] })];
                    case 1:
                        event = _a.sent();
                        if (!event) {
                            throw new common_1.HttpException('Event not found', common_1.HttpStatus.NOT_FOUND);
                        }
                        Object.assign(event, __assign(__assign({}, eventData), { career: null }));
                        if (!eventData.careerId) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.careerRepository.getById(eventData.careerId)];
                    case 2:
                        career = _a.sent();
                        event.career = career;
                        _a.label = 3;
                    case 3: return [4 /*yield*/, this.eventRepository.save(event)];
                    case 4:
                        _a.sent();
                        return [4 /*yield*/, this.eventRepository.findOne(id, { relations: ['career'] })];
                    case 5:
                        updatedEvent = _a.sent();
                        return [2 /*return*/, (0, class_transformer_1.plainToInstance)(event_response_dto_1.EventResponseDto, updatedEvent)];
                }
            });
        });
    };
    EventRepository.prototype.deleteEvent = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var event;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.eventRepository.findOne(id)];
                    case 1:
                        event = _a.sent();
                        if (!event) {
                            throw new common_1.HttpException('Event not found', common_1.HttpStatus.NOT_FOUND);
                        }
                        return [4 /*yield*/, this.eventRepository.remove(event)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, (0, class_transformer_1.plainToInstance)(event_response_dto_1.EventResponseDto, event)];
                }
            });
        });
    };
    EventRepository.prototype.getEventsByCareer = function (careerId, strictSearch) {
        if (strictSearch === void 0) { strictSearch = false; }
        return __awaiter(this, void 0, void 0, function () {
            var whereCondition, events;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        whereCondition = strictSearch
                            ? { career: { id: careerId } }
                            : [
                                { career: { id: careerId } },
                                { career: null }
                            ];
                        return [4 /*yield*/, this.eventRepository.find({
                                where: whereCondition,
                                relations: ['career']
                            })];
                    case 1:
                        events = _a.sent();
                        return [2 /*return*/, (0, class_transformer_1.plainToInstance)(event_response_dto_1.EventResponseDto, events)];
                }
            });
        });
    };
    EventRepository.prototype.getUpcomingEvents = function (limit, career_id, faculty_id) {
        if (limit === void 0) { limit = 5; }
        return __awaiter(this, void 0, void 0, function () {
            var currentDateBuenosAires, events;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        currentDateBuenosAires = moment().tz('America/Argentina/Buenos_Aires').toDate();
                        return [4 /*yield*/, this.eventRepository.find({
                                where: [
                                    { date: (0, typeorm_1.MoreThanOrEqual)(currentDateBuenosAires), career: { id: career_id }, faculty_id: faculty_id },
                                    { date: (0, typeorm_1.MoreThanOrEqual)(currentDateBuenosAires), career: null, faculty_id: faculty_id },
                                ],
                                take: limit,
                                order: { date: 'ASC' },
                                relations: ['career']
                            })];
                    case 1:
                        events = _a.sent();
                        return [2 /*return*/, (0, class_transformer_1.plainToInstance)(event_response_dto_1.EventResponseDto, events)];
                }
            });
        });
    };
    EventRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)('EVENT_REPOSITORY'))
    ], EventRepository);
    return EventRepository;
}());
exports.EventRepository = EventRepository;
