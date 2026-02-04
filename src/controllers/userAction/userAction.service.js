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
exports.UserActionService = void 0;
var common_1 = require("@nestjs/common");
var class_transformer_1 = require("class-transformer");
var userAction_dto_1 = require("./dto/userAction.dto");
var moment = require("moment-timezone");
var nestjs_winston_1 = require("@payk/nestjs-winston");
var UserActionService = /** @class */ (function () {
    function UserActionService(userActionRepository, userRepository, actionRepository, actionTypeRepository, subjectRepository, subjectCategoryRepository, userSubjectRepository) {
        this.userActionRepository = userActionRepository;
        this.userRepository = userRepository;
        this.actionRepository = actionRepository;
        this.actionTypeRepository = actionTypeRepository;
        this.subjectRepository = subjectRepository;
        this.subjectCategoryRepository = subjectCategoryRepository;
        this.userSubjectRepository = userSubjectRepository;
        this.logger = new nestjs_winston_1.WinstonLogger(UserActionService_1.name);
    }
    UserActionService_1 = UserActionService;
    UserActionService.prototype.logError = function (method, message, error, context) {
        var timestamp = new Date().toISOString();
        var errorMessage = error instanceof Error ? error.stack : JSON.stringify(error);
        var contextInfo = context ? JSON.stringify(context, null, 2) : 'No additional context';
        var logMessage = "\n  [ERROR] ".concat(timestamp, " - ").concat(UserActionService_1.name, ".").concat(method, "\n  Message: ").concat(message, "\n  Error: ").concat(errorMessage, "\n  Context: ").concat(contextInfo, "\n  ----------------------------------------");
        this.logger.error(logMessage);
    };
    UserActionService.prototype.logInfo = function (method, message, data) {
        var timestamp = new Date().toISOString();
        var dataInfo = data ? JSON.stringify(data, null, 2) : 'No additional data';
        var logMessage = "\n  [INFO] ".concat(timestamp, " - ").concat(this.constructor.name, ".").concat(method, "\n  Message: ").concat(message, "\n  Data: ").concat(dataInfo, "\n  ----------------------------------------");
        this.logger.info(logMessage);
    };
    UserActionService.prototype.create = function (createUserActionDto) {
        return __awaiter(this, void 0, void 0, function () {
            var userAction;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository.create(createUserActionDto)];
                    case 1:
                        userAction = _a.sent();
                        return [2 /*return*/, this.toResponseDto(userAction)];
                }
            });
        });
    };
    UserActionService.prototype.findAll = function (page, limit, faculty_id, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, actions, total, responseDtos;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository.findAll(page, limit, faculty_id, startDate, endDate)];
                    case 1:
                        _a = _b.sent(), actions = _a.actions, total = _a.total;
                        responseDtos = actions.map(function (action) { return _this.toResponseDto(action); });
                        return [2 /*return*/, {
                                data: responseDtos,
                                meta: {
                                    total_elements: total,
                                    current_page: page,
                                    per_page: limit,
                                    total_pages: Math.ceil(total / limit),
                                    next_page: +page < Math.ceil(total / limit) ? +page + 1 : null,
                                    previous_page: +page > 1 ? +page - 1 : null
                                }
                            }];
                }
            });
        });
    };
    UserActionService.prototype.findForExport = function (faculty_id, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            var userActions;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository.findAllForExport(faculty_id, startDate, endDate)];
                    case 1:
                        userActions = _a.sent();
                        return [2 /*return*/, userActions.map(function (userAction) { return _this.toResponseDto(userAction); })];
                }
            });
        });
    };
    UserActionService.prototype.findOne = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var userAction;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository.findOne(id)];
                    case 1:
                        userAction = _a.sent();
                        return [2 /*return*/, this.toResponseDto(userAction)];
                }
            });
        });
    };
    UserActionService.prototype.update = function (id, updateUserActionDto) {
        return __awaiter(this, void 0, void 0, function () {
            var userAction;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository.update(id, updateUserActionDto)];
                    case 1:
                        userAction = _a.sent();
                        return [2 /*return*/, this.toResponseDto(userAction)];
                }
            });
        });
    };
    UserActionService.prototype.remove = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository.remove(id)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    UserActionService.prototype.findByUserId = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var userActions;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository.findByUserId(userId)];
                    case 1:
                        userActions = _a.sent();
                        return [2 /*return*/, userActions.map(function (userAction) { return _this.toResponseDto(userAction); })];
                }
            });
        });
    };
    UserActionService.prototype.findByActionId = function (actionId) {
        return __awaiter(this, void 0, void 0, function () {
            var userActions;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository.findByActionId(actionId)];
                    case 1:
                        userActions = _a.sent();
                        return [2 /*return*/, userActions.map(function (userAction) { return _this.toResponseDto(userAction); })];
                }
            });
        });
    };
    UserActionService.prototype.getTotalPointsForUser = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository.getTotalPointsForUser(userId)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserActionService.prototype.addActionToUser = function (type, userId) {
        var _a;
        return __awaiter(this, void 0, void 0, function () {
            var user, err_1, action, newAction, error_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.userRepository.findById(userId)];
                    case 1:
                        user = _b.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        err_1 = _b.sent();
                        this.logError('addActionToUser', "User not found or error fetching user for action ".concat(type), err_1, { userId: userId, actionType: type });
                        return [2 /*return*/, null];
                    case 3: return [4 /*yield*/, this.actionRepository.findByActionTypeName(type)];
                    case 4:
                        action = _b.sent();
                        if (!action) {
                            this.logError('addActionToUser', "Action not found for type: ".concat(type), null, { userId: userId, actionType: type });
                            return [2 /*return*/, null];
                        }
                        _b.label = 5;
                    case 5:
                        _b.trys.push([5, 7, , 8]);
                        return [4 /*yield*/, this.create({
                                user_id: userId,
                                action_id: action.id,
                                points_earned: ((_a = action === null || action === void 0 ? void 0 : action.type) === null || _a === void 0 ? void 0 : _a.points) || 0
                            })];
                    case 6:
                        newAction = _b.sent();
                        return [2 /*return*/, newAction];
                    case 7:
                        error_1 = _b.sent();
                        this.logError('addActionToUser', "Error creating action for user", error_1, { userId: userId, actionType: type });
                        return [2 /*return*/, null];
                    case 8: return [2 /*return*/];
                }
            });
        });
    };
    UserActionService.prototype.checkAndCreateAction = function (type, userId, subject_id) {
        return __awaiter(this, void 0, void 0, function () {
            var canPerformAction, newAction;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.checkAction(type, userId, subject_id)];
                    case 1:
                        canPerformAction = _a.sent();
                        if (!canPerformAction) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.addActionToUser(type, userId)];
                    case 2:
                        newAction = _a.sent();
                        return [2 /*return*/, { created: true, action: newAction }];
                    case 3: return [2 /*return*/, { created: false, message: "Action ".concat(type, " cannot be performed at this time") }];
                }
            });
        });
    };
    UserActionService.prototype.deleteActionsByUserId = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userActionRepository.deleteActionsForUser(userId)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    UserActionService.prototype.checkAction = function (type, userId, subject_id) {
        return __awaiter(this, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = type;
                        switch (_a) {
                            case "LOGIN": return [3 /*break*/, 1];
                            case "LOGIN_STREAK_5_DAYS": return [3 /*break*/, 3];
                            case "ACHIEVE_10_OPINIONS": return [3 /*break*/, 5];
                            case "ADD_SUBJECT_NOTE": return [3 /*break*/, 7];
                        }
                        return [3 /*break*/, 9];
                    case 1: return [4 /*yield*/, this.checkLogin(userId)];
                    case 2: return [2 /*return*/, _b.sent()];
                    case 3: return [4 /*yield*/, this.checkStreak(userId)];
                    case 4: return [2 /*return*/, _b.sent()];
                    case 5: return [4 /*yield*/, this.checkOpinionStreak(userId)];
                    case 6: return [2 /*return*/, _b.sent()];
                    case 7: return [4 /*yield*/, this.checkSubjectNote(userId, subject_id)];
                    case 8: return [2 /*return*/, _b.sent()];
                    case 9: return [2 /*return*/, true];
                }
            });
        });
    };
    UserActionService.prototype.checkLogin = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var actionTypeLogin, userActions, today, alreadyLoggedInToday;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getActionType("LOGIN")];
                    case 1:
                        actionTypeLogin = _a.sent();
                        if (!actionTypeLogin || actionTypeLogin.is_active === false) {
                            return [2 /*return*/, false];
                        }
                        return [4 /*yield*/, this.userActionRepository.findByUserId(userId, actionTypeLogin.id, "DESC", 5)];
                    case 2:
                        userActions = _a.sent();
                        today = moment().startOf('day');
                        alreadyLoggedInToday = userActions.length > 0 && moment(userActions[0].created_at).isSame(today, 'day');
                        // Check if the last login was today
                        if (alreadyLoggedInToday) {
                            return [2 /*return*/, false];
                        }
                        return [2 /*return*/, true];
                }
            });
        });
    };
    UserActionService.prototype.checkStreak = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var actionTypeLoginStreak, actionTypeLogin, loginActions, streakActions, actionsSinceLastStreak, lastStreakDate_1, consecutiveDays;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getActionType("LOGIN_STREAK_5_DAYS")];
                    case 1:
                        actionTypeLoginStreak = _a.sent();
                        if (!actionTypeLoginStreak || actionTypeLoginStreak.is_active === false) {
                            return [2 /*return*/, false];
                        }
                        return [4 /*yield*/, this.getActionType("LOGIN")];
                    case 2:
                        actionTypeLogin = _a.sent();
                        return [4 /*yield*/, this.userActionRepository.findByUserId(userId, actionTypeLogin.id, "DESC", 5)];
                    case 3:
                        loginActions = _a.sent();
                        return [4 /*yield*/, this.userActionRepository.findByUserId(userId, actionTypeLoginStreak.id, "DESC", 1)];
                    case 4:
                        streakActions = _a.sent();
                        if (streakActions.length > 0 && moment(streakActions[0].created_at).isSame(moment().startOf('day'), 'day')) {
                            return [2 /*return*/, false];
                        }
                        actionsSinceLastStreak = [];
                        if (streakActions.length > 0) {
                            lastStreakDate_1 = moment(streakActions[0].created_at).startOf('day');
                            actionsSinceLastStreak = loginActions.filter(function (action) { return moment(action.created_at).isAfter(lastStreakDate_1, 'day'); });
                        }
                        consecutiveDays = this.countConsecutiveDays(actionsSinceLastStreak.length > 0 ? actionsSinceLastStreak : loginActions);
                        return [2 /*return*/, consecutiveDays >= 5];
                }
            });
        });
    };
    UserActionService.prototype.checkOpinionStreak = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var actionTypeOpinionStreak, streakActions, actionTypeOpinion, opinionActions;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getActionType("ACHIEVE_10_OPINIONS")];
                    case 1:
                        actionTypeOpinionStreak = _a.sent();
                        if (!actionTypeOpinionStreak || actionTypeOpinionStreak.is_active === false) {
                            return [2 /*return*/, false];
                        }
                        return [4 /*yield*/, this.userActionRepository.findByUserId(userId, actionTypeOpinionStreak.id, "DESC", 1)];
                    case 2:
                        streakActions = _a.sent();
                        if (streakActions.length > 0) {
                            return [2 /*return*/, false];
                        }
                        return [4 /*yield*/, this.getActionType("ADD_OPINION")];
                    case 3:
                        actionTypeOpinion = _a.sent();
                        return [4 /*yield*/, this.userActionRepository.findByUserId(userId, actionTypeOpinion.id, "DESC", 10)];
                    case 4:
                        opinionActions = _a.sent();
                        return [2 /*return*/, opinionActions.length >= 10];
                }
            });
        });
    };
    UserActionService.prototype.checkIfYearIsCompleteAndCreateAction = function (userId, subject_id) {
        return __awaiter(this, void 0, void 0, function () {
            var subject, category, subjectsInYear, isYearComplete, actionType, result, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 6, , 7]);
                        return [4 /*yield*/, this.subjectRepository.getById(subject_id)];
                    case 1:
                        subject = _a.sent();
                        return [4 /*yield*/, this.subjectCategoryRepository.getById(subject.category_id)];
                    case 2:
                        category = _a.sent();
                        return [4 /*yield*/, this.subjectRepository.getManyByCategory(category.id)];
                    case 3:
                        subjectsInYear = _a.sent();
                        return [4 /*yield*/, this.userSubjectRepository.checkIfExistsAllRegisters(userId, subjectsInYear.map(function (subject) { return subject.id; }))];
                    case 4:
                        isYearComplete = _a.sent();
                        if (!isYearComplete) {
                            this.logInfo("checkIfYearIsCompleteAndCreateAction", "Year not complete for user ".concat(userId, ", subject ").concat(subject_id));
                            return [2 /*return*/, false];
                        }
                        if (category.year === 0 || category.year > 5) {
                            this.logInfo('checkIfYearIsCompleteAndCreateAction', "Year ".concat(category.year, " is invalid for action creation"));
                            return [2 /*return*/, false];
                        }
                        actionType = "COMPLETE_ACADEMIC_YEAR_".concat(category.year);
                        return [4 /*yield*/, this.checkAndCreateAction(actionType, userId, subject_id)];
                    case 5:
                        result = _a.sent();
                        if (result.created) {
                            this.logInfo('checkIfYearIsCompleteAndCreateAction', "Created action ".concat(actionType, " for user ").concat(userId));
                            return [2 /*return*/, true];
                        }
                        else {
                            this.logger.warn("Failed to create action ".concat(actionType, " for user ").concat(userId, ": ").concat(result.message));
                            return [2 /*return*/, false];
                        }
                        return [3 /*break*/, 7];
                    case 6:
                        error_2 = _a.sent();
                        this.logError('checkIfYearIsCompleteAndCreateAction', "Error checking year completion", error_2, { userId: userId, subject_id: subject_id });
                        return [2 /*return*/, false];
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    UserActionService.prototype.checkSubjectNote = function (userId, subjectId) {
        return __awaiter(this, void 0, void 0, function () {
            var alreadyExist;
            return __generator(this, function (_a) {
                alreadyExist = this.userSubjectRepository.checkIfExistsAllRegisters(userId, [+subjectId]);
                return [2 /*return*/, !alreadyExist];
            });
        });
    };
    UserActionService.prototype.getActionType = function (type) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.actionTypeRepository.findByName(type)];
            });
        });
    };
    UserActionService.prototype.countConsecutiveDays = function (actions) {
        if (actions.length === 0)
            return 0;
        var consecutiveDays = 1; // Start with 1 for the most recent login
        var lastDate = moment(actions[0].created_at).startOf('day');
        for (var i = 1; i < actions.length; i++) {
            var actionDate = moment(actions[i].created_at).startOf('day');
            if (lastDate.diff(actionDate, 'days') === 1) {
                consecutiveDays++;
                lastDate = actionDate;
            }
            else {
                break; // Break the streak if there's a gap
            }
        }
        return consecutiveDays;
    };
    UserActionService.prototype.toResponseDto = function (userAction) {
        return (0, class_transformer_1.plainToClass)(userAction_dto_1.UserActionResponseDto, userAction, { excludeExtraneousValues: true });
    };
    var UserActionService_1;
    UserActionService = UserActionService_1 = __decorate([
        (0, common_1.Injectable)()
    ], UserActionService);
    return UserActionService;
}());
exports.UserActionService = UserActionService;
