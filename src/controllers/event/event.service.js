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
exports.EventsService = void 0;
var common_1 = require("@nestjs/common");
var EventsService = /** @class */ (function () {
    function EventsService(eventsRepository, careerRepository) {
        this.eventsRepository = eventsRepository;
        this.careerRepository = careerRepository;
        this.logger = new common_1.Logger(EventsService_1.name);
    }
    EventsService_1 = EventsService;
    EventsService.prototype.logInfo = function (method, message, data) {
        var logMessage = "\n[INFO] ".concat(method, "\n").concat(message, "\n").concat(data ? "Data: ".concat(JSON.stringify(data, null, 2)) : '', "\n----------------------------------------");
        this.logger.log(logMessage);
    };
    EventsService.prototype.logError = function (method, message, error, data) {
        var logMessage = "\n[ERROR] ".concat(method, "\n").concat(message, "\n").concat(data ? "Data: ".concat(JSON.stringify(data, null, 2)) : '', "\nError: ").concat(error.message, "\nStack: ").concat(error.stack, "\n----------------------------------------");
        this.logger.error(logMessage);
    };
    EventsService.prototype.getAllEvents = function (page, per_page, facultyId, career_id) {
        return __awaiter(this, void 0, void 0, function () {
            var result, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('getAllEvents', 'Getting all events', { page: page, per_page: per_page, career_id: career_id });
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.eventsRepository.getAllEvents(page, per_page, facultyId, career_id)];
                    case 2:
                        result = _a.sent();
                        this.logInfo('getAllEvents', "Successfully retrieved ".concat(result.data.length, " events"));
                        return [2 /*return*/, result];
                    case 3:
                        error_1 = _a.sent();
                        this.logError('getAllEvents', 'Error getting all events', error_1, { page: page, per_page: per_page, career_id: career_id });
                        throw error_1;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    EventsService.prototype.getEventById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var event_1, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('getEventById', "Getting event by ID: ".concat(id));
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.eventsRepository.getEventById(id)];
                    case 2:
                        event_1 = _a.sent();
                        this.logInfo('getEventById', "Successfully retrieved event with ID: ".concat(id));
                        return [2 /*return*/, event_1];
                    case 3:
                        error_2 = _a.sent();
                        this.logError('getEventById', "Error getting event by ID ".concat(id), error_2);
                        throw error_2;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    EventsService.prototype.createEvent = function (eventData) {
        return __awaiter(this, void 0, void 0, function () {
            var createdEvent, error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('createEvent', 'Creating new event', eventData);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 5, , 6]);
                        if (!eventData.careerId) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.careerRepository.getById(eventData.careerId)];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3: return [4 /*yield*/, this.eventsRepository.createEvent(eventData)];
                    case 4:
                        createdEvent = _a.sent();
                        this.logInfo('createEvent', "Successfully created event with ID: ".concat(createdEvent.id));
                        return [2 /*return*/, createdEvent];
                    case 5:
                        error_3 = _a.sent();
                        this.logError('createEvent', 'Error creating event', error_3, eventData);
                        throw error_3;
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    EventsService.prototype.updateEvent = function (id, eventData) {
        return __awaiter(this, void 0, void 0, function () {
            var updatedEvent, error_4;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('updateEvent', "Updating event with ID ".concat(id), eventData);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 5, , 6]);
                        if (!eventData.careerId) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.careerRepository.getById(eventData.careerId)];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3: return [4 /*yield*/, this.eventsRepository.updateEvent(id, eventData)];
                    case 4:
                        updatedEvent = _a.sent();
                        this.logInfo('updateEvent', "Successfully updated event with ID: ".concat(id));
                        return [2 /*return*/, updatedEvent];
                    case 5:
                        error_4 = _a.sent();
                        this.logError('updateEvent', "Error updating event with ID ".concat(id), error_4, eventData);
                        throw error_4;
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    EventsService.prototype.deleteEvent = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var deletedEvent, error_5;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('deleteEvent', "Deleting event with ID: ".concat(id));
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.eventsRepository.deleteEvent(id)];
                    case 2:
                        deletedEvent = _a.sent();
                        this.logInfo('deleteEvent', "Successfully deleted event with ID: ".concat(id));
                        return [2 /*return*/, deletedEvent];
                    case 3:
                        error_5 = _a.sent();
                        this.logError('deleteEvent', "Error deleting event with ID ".concat(id), error_5);
                        throw error_5;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    EventsService.prototype.getEventsByCareer = function (careerId, strictSearch) {
        if (strictSearch === void 0) { strictSearch = false; }
        return __awaiter(this, void 0, void 0, function () {
            var events, error_6;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('getEventsByCareer', 'Getting events by career', { careerId: careerId, strictSearch: strictSearch });
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.eventsRepository.getEventsByCareer(careerId, strictSearch)];
                    case 2:
                        events = _a.sent();
                        this.logInfo('getEventsByCareer', "Successfully retrieved ".concat(events.length, " events for career ID: ").concat(careerId));
                        return [2 /*return*/, events];
                    case 3:
                        error_6 = _a.sent();
                        this.logError('getEventsByCareer', "Error getting events by career ID ".concat(careerId), error_6, { careerId: careerId, strictSearch: strictSearch });
                        throw error_6;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    EventsService.prototype.getUpcomingEvents = function (limit, career_id, faculty_id) {
        if (limit === void 0) { limit = 5; }
        return __awaiter(this, void 0, void 0, function () {
            var events, error_7;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('getUpcomingEvents', 'Getting upcoming events', { limit: limit, career_id: career_id });
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.eventsRepository.getUpcomingEvents(limit, career_id, faculty_id)];
                    case 2:
                        events = _a.sent();
                        this.logInfo('getUpcomingEvents', "Successfully retrieved ".concat(events.length, " upcoming events"));
                        return [2 /*return*/, events];
                    case 3:
                        error_7 = _a.sent();
                        this.logError('getUpcomingEvents', 'Error getting upcoming events', error_7, { limit: limit, career_id: career_id });
                        throw error_7;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    var EventsService_1;
    EventsService = EventsService_1 = __decorate([
        (0, common_1.Injectable)()
    ], EventsService);
    return EventsService;
}());
exports.EventsService = EventsService;
