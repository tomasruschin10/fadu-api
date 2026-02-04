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
exports.UserRepository = void 0;
var common_1 = require("@nestjs/common");
var typeorm_1 = require("typeorm");
var bcrypt = require("bcrypt");
var status_enum_1 = require("../../../controllers/rewards-requests/enum/status.enum");
var UsersPoints_enum_1 = require("../../../controllers/user/enums/UsersPoints.enum");
var moment = require("moment-timezone");
var helpers_1 = require("../../../utils/helpers");
var UserRepository = /** @class */ (function () {
    function UserRepository(usersRepository, userActionRepository) {
        this.usersRepository = usersRepository;
        this.userActionRepository = userActionRepository;
    }
    UserRepository.prototype.findForLogin = function (uoe) {
        var _a, _b;
        return __awaiter(this, void 0, void 0, function () {
            var param, user;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        param = (uoe || "").trim();
                        return [4 /*yield*/, this.usersRepository.findOne({
                                where: [{ username: param }, { email: param }],
                                relations: ["userRole", "userRole.role", "image", "career"],
                                order: { id: "DESC" }
                            })];
                    case 1:
                        user = _c.sent();
                        if (!user)
                            return [2 /*return*/, null];
                        return [2 /*return*/, {
                                id: user.id,
                                username: user.username,
                                email: user.email,
                                password: user.password,
                                active: !!user.active,
                                isConfirm: !!user.isConfirm,
                                userRole: user.userRole
                                    ? user.userRole.map(function (ur) { return ({
                                        role_id: ur.role_id,
                                        role: ur.role ? { id: ur.role.id, name: ur.role.name } : undefined
                                    }); })
                                    : undefined,
                                image_id: (_a = user.image_id) !== null && _a !== void 0 ? _a : null,
                                faculty_id: (_b = user.faculty_id) !== null && _b !== void 0 ? _b : null,
                                career: user.career ? { id: user.career.id, name: user.career.name } : null
                            }];
                }
            });
        });
    };
    UserRepository.prototype.findUsername = function (uoe) {
        return __awaiter(this, void 0, void 0, function () {
            var param;
            return __generator(this, function (_a) {
                param = (uoe || "").trim();
                return [2 /*return*/, this.usersRepository
                        .createQueryBuilder("u")
                        .leftJoinAndSelect("u.userRole", "ur")
                        .leftJoinAndSelect("ur.role", "r")
                        .leftJoinAndSelect("u.career", "uc")
                        .leftJoinAndSelect("u.image", "ui")
                        .where("u.username = :param OR u.email = :param", { param: param })
                        .orderBy("u.id", "DESC")
                        .getOne()];
            });
        });
    };
    UserRepository.prototype.findUserByGoogleEmail = function (email, google_user) {
        return __awaiter(this, void 0, void 0, function () {
            var queryBuilder;
            return __generator(this, function (_a) {
                queryBuilder = this.usersRepository
                    .createQueryBuilder("u")
                    .leftJoinAndSelect("u.userRole", "ur")
                    .innerJoinAndSelect("ur.role", "r")
                    .leftJoinAndSelect("u.career", "uc")
                    .leftJoinAndSelect("u.image", "ui")
                    .where("u.email = :email", { email: email });
                if (google_user) {
                    queryBuilder.andWhere("u.google_user = :google_user", {
                        google_user: true
                    });
                }
                return [2 /*return*/, queryBuilder.orderBy("u.id", "DESC").getOne()];
            });
        });
    };
    UserRepository.prototype.findUserByAppleEmail = function (email, apple_user) {
        return __awaiter(this, void 0, void 0, function () {
            var queryBuilder;
            return __generator(this, function (_a) {
                queryBuilder = this.usersRepository
                    .createQueryBuilder("u")
                    .leftJoinAndSelect("u.userRole", "ur")
                    .innerJoinAndSelect("ur.role", "r")
                    .leftJoinAndSelect("u.career", "uc")
                    .leftJoinAndSelect("u.image", "ui")
                    .where("u.email = :email", { email: email });
                if (apple_user) {
                    queryBuilder.andWhere("u.apple_user = :apple_user", {
                        apple_user: true
                    });
                }
                return [2 /*return*/, queryBuilder.orderBy("u.id", "DESC").getOne()];
            });
        });
    };
    UserRepository.prototype.saveUser = function (user) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.usersRepository.save(user)];
            });
        });
    };
    UserRepository.prototype.register = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var hash, user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, bcrypt.hash(request.password, 12)];
                    case 1:
                        hash = _a.sent();
                        user = this.usersRepository.create({
                            username: request.username,
                            email: request.email,
                            password: hash,
                            name: request.name ? request.name : null,
                            lastname: request.lastname ? request.lastname : null,
                            phone: request.phone ? request.phone : null,
                            instagram: request.instagram ? request.instagram : null,
                            web: request.web ? request.web : null,
                            active: request.active,
                            uid: request.uid ? request.uid : null,
                            career_id: request.career_id ? request.career_id : null,
                            image_id: request.image_id,
                            google_user: request.google_user ? request.google_user : false,
                            apple_user: request.apple_user ? request.apple_user : false,
                            device_token: request.device_token ? request.device_token : null,
                            isConfirm: request.isConfirm ? request.isConfirm : false,
                            emailConfirmationCode: request.emailConfirmationCode ? request.emailConfirmationCode : null
                        });
                        return [4 /*yield*/, this.usersRepository.save(user)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    UserRepository.prototype.getAll = function (id, page, per_page, search, faculty_id, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            var offset, queryBuilder, parsedStartDate, parsedEndDate, _a, users, total;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        offset = (parseInt(page) - 1) * parseInt(per_page);
                        queryBuilder = this.usersRepository
                            .createQueryBuilder("u")
                            .leftJoinAndSelect("u.userRole", "ur")
                            .innerJoinAndSelect("ur.role", "r")
                            .leftJoinAndSelect("u.career", "uc")
                            .leftJoinAndSelect("u.image", "ui")
                            .where(id ? "ur.role_id = ".concat(id) : "")
                            .andWhere(new typeorm_1.Brackets(function (qb) {
                            qb.where('u.name LIKE :search', { search: "%".concat(search, "%") })
                                .orWhere('u.lastname LIKE :search', { search: "%".concat(search, "%") })
                                .orWhere('u.email LIKE :search', { search: "%".concat(search, "%") })
                                .orWhere('u.username LIKE :search', { search: "%".concat(search, "%") });
                        }));
                        // Filtrar por faculty_id si está presente
                        if (faculty_id !== null && faculty_id !== undefined) {
                            queryBuilder.andWhere('u.faculty_id = :faculty_id', { faculty_id: faculty_id });
                        }
                        // A&ntilde;adir filtro por fecha de creaci&oacute;n si se proporcionan ambas fechas
                        if (startDate && endDate) {
                            parsedStartDate = (0, helpers_1.parseDate)(startDate);
                            parsedEndDate = (0, helpers_1.parseDate)(endDate);
                            parsedEndDate.setHours(23, 59, 59, 999);
                            queryBuilder.andWhere('u.created_at BETWEEN :startDate AND :endDate', {
                                startDate: parsedStartDate,
                                endDate: parsedEndDate
                            });
                        }
                        return [4 /*yield*/, queryBuilder
                                .orderBy("u.id", "DESC")
                                .skip(offset)
                                .take(parseInt(per_page))
                                .getManyAndCount()];
                    case 1:
                        _a = _b.sent(), users = _a[0], total = _a[1];
                        return [2 /*return*/, { users: users, total: total }];
                }
            });
        });
    };
    UserRepository.prototype.getAllForExport = function (id, search, faculty_id, startDate, endDate) {
        return __awaiter(this, void 0, void 0, function () {
            var queryBuilder, parsedStartDate, parsedEndDate, _a, users, total;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        queryBuilder = this.usersRepository
                            .createQueryBuilder("u")
                            .leftJoinAndSelect("u.userRole", "ur")
                            .innerJoinAndSelect("ur.role", "r")
                            .leftJoinAndSelect("u.career", "uc")
                            .leftJoinAndSelect("u.image", "ui")
                            .where(id ? "ur.role_id = ".concat(id) : "")
                            .andWhere(new typeorm_1.Brackets(function (qb) {
                            qb.where('u.name LIKE :search', { search: "%".concat(search, "%") })
                                .orWhere('u.lastname LIKE :search', { search: "%".concat(search, "%") })
                                .orWhere('u.email LIKE :search', { search: "%".concat(search, "%") })
                                .orWhere('u.username LIKE :search', { search: "%".concat(search, "%") });
                        }));
                        // Filtrar por faculty_id si está presente
                        if (faculty_id !== null && faculty_id !== undefined) {
                            queryBuilder.andWhere('u.faculty_id = :faculty_id', { faculty_id: faculty_id });
                        }
                        if (startDate && endDate) {
                            parsedStartDate = (0, helpers_1.parseDate)(startDate);
                            parsedEndDate = (0, helpers_1.parseDate)(endDate);
                            parsedEndDate.setHours(23, 59, 59, 999);
                            queryBuilder.andWhere('u.created_at BETWEEN :startDate AND :endDate', {
                                startDate: parsedStartDate,
                                endDate: parsedEndDate
                            });
                        }
                        return [4 /*yield*/, queryBuilder
                                .orderBy("u.id", "DESC")
                                .getManyAndCount()];
                    case 1:
                        _a = _b.sent(), users = _a[0], total = _a[1];
                        return [2 /*return*/, { users: users, total: total }];
                }
            });
        });
    };
    UserRepository.prototype.findById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.usersRepository
                            .createQueryBuilder("u")
                            .leftJoinAndSelect("u.userRole", "ur")
                            .innerJoinAndSelect("ur.role", "r")
                            .leftJoinAndSelect("u.career", "uc")
                            .leftJoinAndSelect("u.image", "ui")
                            .where(isNaN(id) ? "u.uid = '".concat(id, "' ") : " u.id = ".concat(id))
                            .getOne()];
                    case 1:
                        user = _a.sent();
                        if (!user) {
                            throw new common_1.HttpException("error! record not found", common_1.HttpStatus.NOT_FOUND);
                        }
                        return [2 /*return*/, user];
                }
            });
        });
    };
    UserRepository.prototype.update = function (id, request) {
        return __awaiter(this, void 0, void 0, function () {
            var user, userEmail, validatePass, hash;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.usersRepository
                            .createQueryBuilder("u")
                            .where(isNaN(id) ? "u.uid = '".concat(id, "' ") : " u.id = ".concat(id))
                            .getOne()];
                    case 1:
                        user = _a.sent();
                        if (!user)
                            throw new common_1.HttpException("error! record not found", common_1.HttpStatus.NOT_FOUND);
                        if (!request.email) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.findUsername(request.email)];
                    case 2:
                        userEmail = _a.sent();
                        if (userEmail && userEmail.id != id)
                            throw new common_1.BadRequestException(["email is already in use"]);
                        _a.label = 3;
                    case 3:
                        if (!request.password) return [3 /*break*/, 6];
                        return [4 /*yield*/, bcrypt.compare(request.password, user.password)];
                    case 4:
                        validatePass = _a.sent();
                        if (!validatePass) {
                            throw new common_1.BadRequestException(["incorrect current password"]);
                        }
                        return [4 /*yield*/, bcrypt.hash(request.newpassword, 12)];
                    case 5:
                        hash = _a.sent();
                        request.newpassword
                            ? (user.password = hash)
                            : (user.password = user.password);
                        delete request.password;
                        _a.label = 6;
                    case 6: return [4 /*yield*/, this.updateObject(user, request)];
                    case 7:
                        user = _a.sent();
                        return [4 /*yield*/, this.usersRepository.save(user)];
                    case 8:
                        _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    UserRepository.prototype.updateObject = function (object, request) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                Object.keys(object).map(function (key) {
                    if (request[key] || request[key] == 0) {
                        if (request[key] != "") {
                            object[key] = request[key];
                        }
                    }
                });
                return [2 /*return*/, object];
            });
        });
    };
    UserRepository.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.usersRepository
                            .createQueryBuilder("u")
                            .where(isNaN(id) ? "u.uid = '".concat(id, "' ") : " u.id = ".concat(id))
                            .getOne()];
                    case 1:
                        user = _a.sent();
                        if (!user)
                            throw new common_1.HttpException("error! record not found", common_1.HttpStatus.NOT_FOUND);
                        return [4 /*yield*/, this.usersRepository["delete"](user.id)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    UserRepository.prototype.validateRecoveryToken = function (token) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.usersRepository
                            .createQueryBuilder("u")
                            .where("u.remember_token = :token", { token: token })
                            .getOne()];
                    case 1:
                        user = _a.sent();
                        if (!user)
                            throw new common_1.HttpException("error! wrong token or expired", common_1.HttpStatus.NOT_FOUND);
                        user.remember_token = null;
                        return [4 /*yield*/, this.usersRepository.save(user)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    UserRepository.prototype.updatePassToken = function (id, password) {
        return __awaiter(this, void 0, void 0, function () {
            var user, hash;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.usersRepository
                            .createQueryBuilder("u")
                            .where("u.id = :id", { id: id })
                            .getOne()];
                    case 1:
                        user = _a.sent();
                        if (!user)
                            throw new common_1.HttpException("error! record not found", common_1.HttpStatus.NOT_FOUND);
                        return [4 /*yield*/, bcrypt.hash(password, 12)];
                    case 2:
                        hash = _a.sent();
                        user.password = hash;
                        return [4 /*yield*/, this.usersRepository.save(user)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, "success"];
                }
            });
        });
    };
    UserRepository.prototype.getUsersTokens = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.usersRepository
                            .createQueryBuilder("user")
                            .where("user.device_token IS NOT NULL")
                            .getMany()];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    UserRepository.prototype.getOpinionPoints = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var cutoffDate, user, opinoinCount, rewardRequestsCount, opinionsToPoints, pointsToBeDeducted, pointsFromReferrals, actionsByUser, pointsFromActions, total;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        cutoffDate = moment('2025-05-01').toDate();
                        return [4 /*yield*/, this.usersRepository.createQueryBuilder('user')
                                .leftJoinAndSelect('user.opinions', 'opinion', 'opinion.created_at < :cutoffDate', { cutoffDate: cutoffDate })
                                .leftJoinAndSelect('user.rewardRequests', 'rewardRequest', 'rewardRequest.status <> :status', { status: status_enum_1.RewardsRequestStatus.REJECTED })
                                .leftJoinAndSelect('user.referralHistory', 'referralHistory', 'referralHistory.created_at < :cutoffDate', { cutoffDate: cutoffDate })
                                .where('user.id = :id', { id: userId })
                                .getOne()];
                    case 1:
                        user = _a.sent();
                        if (!user)
                            throw new common_1.HttpException('error! record not found', common_1.HttpStatus.NOT_FOUND);
                        opinoinCount = user ? user.opinionCount : 0;
                        rewardRequestsCount = user ? user.rewardRequestsCount : 0;
                        opinionsToPoints = opinoinCount * UsersPoints_enum_1.UsersPoints.DEFAULT;
                        pointsToBeDeducted = rewardRequestsCount * UsersPoints_enum_1.UsersPoints.DEFAULT;
                        pointsFromReferrals = user.referralHistory ? user.referralHistory.length * UsersPoints_enum_1.UsersPoints.DEFAULT : 0;
                        return [4 /*yield*/, this.userActionRepository.find({ where: { user_id: userId } })];
                    case 2:
                        actionsByUser = _a.sent();
                        pointsFromActions = actionsByUser.reduce(function (acc, curr) { return acc + curr.points_earned; }, 0);
                        total = (pointsFromReferrals + opinionsToPoints + pointsFromActions) - pointsToBeDeducted;
                        return [2 /*return*/, total];
                }
            });
        });
    };
    UserRepository.prototype.getUsersRankedByPoints = function (page, per_page, orderBy, order, startDate, endDate) {
        if (page === void 0) { page = 1; }
        if (per_page === void 0) { per_page = 10; }
        if (orderBy === void 0) { orderBy = 'totalPoints'; }
        if (order === void 0) { order = 'DESC'; }
        return __awaiter(this, void 0, void 0, function () {
            var offset, dateFilterClause, dateFilterParams, query, countQuery, cutoffDate, defaultPoints, rejectedStatus, now, startOfWeek, endOfWeek, startOfMonth, endOfMonth, queryParams, _a, users, totalCount, total, last_page, error_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        offset = (page - 1) * per_page;
                        dateFilterClause = '';
                        dateFilterParams = [];
                        if (startDate && endDate) {
                            dateFilterClause = 'AND u.created_at BETWEEN ? AND ?';
                            dateFilterParams = [(0, helpers_1.parseDate)(startDate), (0, helpers_1.parseDate)(endDate).setHours(23, 59, 59, 999)];
                        }
                        query = "\n      SELECT \n        u.*,\n        (SELECT COUNT(*) FROM opinions o WHERE o.student_id = u.id AND o.created_at < ?) as opinionCount,\n        (SELECT COUNT(*) FROM rewards_requests rr WHERE rr.user_id = u.id) as rewardRequestsCount,\n        (SELECT COUNT(*) FROM referral_history rh WHERE rh.token = u.referral_token AND rh.created_at < ?) as referralCount,\n        COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id), 0) as actionPoints,\n        COALESCE(\n          (SELECT COUNT(*) FROM opinions o WHERE o.student_id = u.id AND o.created_at < ?) * ?\n          +\n          (SELECT COUNT(*) FROM referral_history rh WHERE rh.token = u.referral_token AND rh.created_at < ?) * ?\n          +\n          COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id), 0)\n          -\n          (SELECT COUNT(*) FROM rewards_requests rr WHERE rr.user_id = u.id AND rr.status != ?) * ?,\n          0\n        ) as totalPoints,\n        COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id AND ua.created_at >= ? AND ua.created_at < ?), 0) as weeklyPoints,\n        COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id AND ua.created_at >= ? AND ua.created_at < ?), 0) as monthlyPoints\n      FROM \n        users u\n      WHERE 1=1 ".concat(dateFilterClause, "\n      ORDER BY \n        ").concat(orderBy, " ").concat(order, "\n      LIMIT ? OFFSET ?\n    ");
                        countQuery = "SELECT COUNT(*) as total FROM users ".concat(dateFilterClause ? "WHERE ".concat(dateFilterClause) : '');
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        cutoffDate = moment('2025-05-01').toDate();
                        defaultPoints = UsersPoints_enum_1.UsersPoints.DEFAULT;
                        rejectedStatus = status_enum_1.RewardsRequestStatus.REJECTED;
                        now = moment().tz('America/Argentina/Buenos_Aires');
                        startOfWeek = now.clone().startOf('week').toDate();
                        endOfWeek = now.clone().endOf('week').toDate();
                        startOfMonth = now.clone().startOf('month').toDate();
                        endOfMonth = now.clone().endOf('month').toDate();
                        queryParams = __spreadArray(__spreadArray([
                            cutoffDate,
                            cutoffDate,
                            cutoffDate,
                            defaultPoints,
                            cutoffDate,
                            defaultPoints,
                            rejectedStatus,
                            defaultPoints,
                            startOfWeek,
                            endOfWeek,
                            startOfMonth,
                            endOfMonth
                        ], dateFilterParams, true), [
                            per_page,
                            offset
                        ], false);
                        return [4 /*yield*/, Promise.all([
                                this.usersRepository.query(query, queryParams),
                                this.usersRepository.query(countQuery, dateFilterParams)
                            ])];
                    case 2:
                        _a = _b.sent(), users = _a[0], totalCount = _a[1];
                        total = parseInt(totalCount[0].total);
                        last_page = Math.ceil(total / per_page);
                        return [2 /*return*/, {
                                data: users.map(function (user) {
                                    return __assign(__assign({}, user), { opinionCount: Number(user.opinionCount), rewardRequestsCount: Number(user.rewardRequestsCount), referralCount: Number(user.referralCount), totalPoints: Number(user.totalPoints), actionPoints: Number(user.actionPoints), weeklyPoints: Number(user.weeklyPoints), monthlyPoints: Number(user.monthlyPoints) });
                                }),
                                meta: {
                                    per_page: per_page,
                                    total_elements: total,
                                    total_pages: last_page,
                                    current_page: page,
                                    next_page: page < last_page ? page + 1 : null,
                                    previous_page: page > 1 ? page - 1 : null
                                }
                            }];
                    case 3:
                        error_1 = _b.sent();
                        console.error('Error in getUsersRankedByPoints:', error_1);
                        throw new common_1.HttpException('Error al obtener el ranking de usuarios', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    UserRepository.prototype.getUsersRankedByPointsForExport = function (order, orderBy, startDate, endDate) {
        if (order === void 0) { order = 'DESC'; }
        if (orderBy === void 0) { orderBy = 'totalPoints'; }
        return __awaiter(this, void 0, void 0, function () {
            var dateFilterClause, dateFilterParams, query, countQuery, cutoffDate, defaultPoints, rejectedStatus, now, startOfWeek, endOfWeek, startOfMonth, endOfMonth, queryParams, _a, users, totalCount, total, error_2;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        dateFilterClause = '';
                        dateFilterParams = [];
                        if (startDate && endDate) {
                            dateFilterClause = 'AND u.created_at BETWEEN ? AND ?';
                            dateFilterParams = [(0, helpers_1.parseDate)(startDate), (0, helpers_1.parseDate)(endDate).setHours(23, 59, 59, 999)];
                        }
                        query = "\n      SELECT \n        u.*,\n        (SELECT COUNT(*) FROM opinions o WHERE o.student_id = u.id AND o.created_at < ?) as opinionCount,\n        (SELECT COUNT(*) FROM rewards_requests rr WHERE rr.user_id = u.id) as rewardRequestsCount,\n        (SELECT COUNT(*) FROM referral_history rh WHERE rh.token = u.referral_token AND rh.created_at < ?) as referralCount,\n        COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id), 0) as actionPoints,\n        COALESCE(\n          (SELECT COUNT(*) FROM opinions o WHERE o.student_id = u.id AND o.created_at < ?) * ?\n          +\n          (SELECT COUNT(*) FROM referral_history rh WHERE rh.token = u.referral_token AND rh.created_at < ?) * ?\n          +\n          COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id), 0)\n          -\n          (SELECT COUNT(*) FROM rewards_requests rr WHERE rr.user_id = u.id AND rr.status != ?) * ?,\n          0\n        ) as totalPoints,\n        COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id AND ua.created_at >= ? AND ua.created_at < ?), 0) as weeklyPoints,\n        COALESCE((SELECT SUM(ua.points_earned) FROM user_actions ua WHERE ua.user_id = u.id AND ua.created_at >= ? AND ua.created_at < ?), 0) as monthlyPoints\n      FROM \n        users u\n      WHERE 1=1 ".concat(dateFilterClause, "\n      ORDER BY \n        ").concat(orderBy, " ").concat(order, "\n    ");
                        countQuery = "SELECT COUNT(*) as total FROM users ".concat(dateFilterClause ? "WHERE ".concat(dateFilterClause) : '');
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        cutoffDate = moment('2025-05-01').toDate();
                        defaultPoints = UsersPoints_enum_1.UsersPoints.DEFAULT;
                        rejectedStatus = status_enum_1.RewardsRequestStatus.REJECTED;
                        now = moment().tz('America/Argentina/Buenos_Aires');
                        startOfWeek = now.clone().startOf('week').toDate();
                        endOfWeek = now.clone().endOf('week').toDate();
                        startOfMonth = now.clone().startOf('month').toDate();
                        endOfMonth = now.clone().endOf('month').toDate();
                        queryParams = __spreadArray([
                            cutoffDate,
                            cutoffDate,
                            cutoffDate,
                            defaultPoints,
                            cutoffDate,
                            defaultPoints,
                            rejectedStatus,
                            defaultPoints,
                            startOfWeek,
                            endOfWeek,
                            startOfMonth,
                            endOfMonth
                        ], dateFilterParams, true);
                        return [4 /*yield*/, Promise.all([
                                this.usersRepository.query(query, queryParams),
                                this.usersRepository.query(countQuery, dateFilterParams)
                            ])];
                    case 2:
                        _a = _b.sent(), users = _a[0], totalCount = _a[1];
                        total = parseInt(totalCount[0].total);
                        return [2 /*return*/, users];
                    case 3:
                        error_2 = _b.sent();
                        console.error('Error in getUsersRankedByPoints:', error_2);
                        throw new common_1.HttpException('Error al obtener el ranking de usuarios', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    UserRepository.prototype.getReferralToken = function (user_id) {
        return __awaiter(this, void 0, void 0, function () {
            var user, token;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.usersRepository
                            .createQueryBuilder("user")
                            .where("user.id = :id", { id: user_id })
                            .getOne()];
                    case 1:
                        user = _a.sent();
                        if (!user)
                            throw new common_1.HttpException("User not found", common_1.HttpStatus.NOT_FOUND);
                        token = user.referral_token;
                        if (!!token) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.giveUserReferralToken(user_id)];
                    case 2:
                        token = _a.sent();
                        _a.label = 3;
                    case 3: return [2 /*return*/, token];
                }
            });
        });
    };
    UserRepository.prototype.generateRandomToken = function () {
        return Math.floor(100000 + Math.random() * 900000).toString();
    };
    UserRepository.prototype.giveUserReferralToken = function (user_id) {
        return __awaiter(this, void 0, void 0, function () {
            var token, tokenAlreadyInUse;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        token = this.generateRandomToken();
                        return [4 /*yield*/, this.usersRepository
                                .createQueryBuilder('user')
                                .where('user.referral_token = :token', { token: token })
                                .getOne()];
                    case 1:
                        tokenAlreadyInUse = _a.sent();
                        _a.label = 2;
                    case 2:
                        if (tokenAlreadyInUse) return [3 /*break*/, 0];
                        _a.label = 3;
                    case 3: return [4 /*yield*/, this.usersRepository.update(user_id, { referral_token: token })];
                    case 4:
                        _a.sent();
                        return [2 /*return*/, token];
                }
            });
        });
    };
    UserRepository.prototype.getUserByToken = function (token) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.usersRepository
                            .createQueryBuilder('user')
                            .where('user.referral_token = :token', { token: token })
                            .getOne()];
                    case 1:
                        user = _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    UserRepository.prototype.search = function (page, per_page, search) {
        return __awaiter(this, void 0, void 0, function () {
            var offset, users;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        offset = (parseInt(page) - 1) * parseInt(per_page);
                        return [4 /*yield*/, this.usersRepository.createQueryBuilder('u')
                                .where('u.name LIKE :search', { search: "%".concat(search, "%") })
                                .orWhere('u.lastname LIKE :search', { search: "%".concat(search, "%") })
                                .orWhere('u.email LIKE :search', { search: "%".concat(search, "%") })
                                .orWhere('u.username LIKE :search', { search: "%".concat(search, "%") })
                                .skip(offset)
                                .take(parseInt(per_page))
                                .getMany()];
                    case 1:
                        users = _a.sent();
                        return [2 /*return*/, users];
                }
            });
        });
    };
    UserRepository.prototype.getRepository = function () {
        return this.usersRepository;
    };
    UserRepository = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, common_1.Inject)("USER_REPOSITORY")),
        __param(1, (0, common_1.Inject)("ACTIONS_USER_REPOSITORY"))
    ], UserRepository);
    return UserRepository;
}());
exports.UserRepository = UserRepository;
