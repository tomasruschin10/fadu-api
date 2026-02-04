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
exports.AuthService = void 0;
var common_1 = require("@nestjs/common");
var nestjs_winston_1 = require("@payk/nestjs-winston");
var bcrytp = require("bcrypt");
var fromEmails_enum_1 = require("../email/fromEmails.enum");
var ActionType_enum_1 = require("../actionType/ActionType.enum");
var AuthService = /** @class */ (function () {
    function AuthService(userRepository, userRoleRepository, imageRepository, mailerService, mailPasswordHtml, mailPasswordCodeHtml, firestorageService, emailService, userActionService, userInteractionService) {
        this.userRepository = userRepository;
        this.userRoleRepository = userRoleRepository;
        this.imageRepository = imageRepository;
        this.mailerService = mailerService;
        this.mailPasswordHtml = mailPasswordHtml;
        this.mailPasswordCodeHtml = mailPasswordCodeHtml;
        this.firestorageService = firestorageService;
        this.emailService = emailService;
        this.userActionService = userActionService;
        this.userInteractionService = userInteractionService;
        this.logger = new nestjs_winston_1.WinstonLogger(AuthService_1.name);
    }
    AuthService_1 = AuthService;
    AuthService.prototype.logInfo = function (method, message, data) {
        var logMessage = "\n[INFO] ".concat(method, "\n").concat(message, "\n").concat(data ? "Data: ".concat(JSON.stringify(data, null, 2)) : '', "\n----------------------------------------");
        this.logger.log(logMessage);
    };
    AuthService.prototype.login = function (userOrEmail, password) {
        return __awaiter(this, void 0, void 0, function () {
            var user, validatePass, loginAction, loginStreakAction, e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('login', 'Attempting user login', { userOrEmail: userOrEmail });
                        return [4 /*yield*/, this.userRepository.findForLogin(userOrEmail)];
                    case 1:
                        user = _a.sent();
                        if (!user) {
                            this.logInfo('login', 'Login failed: User not found', { userOrEmail: userOrEmail });
                            return [2 /*return*/, false];
                        }
                        // Temporary debug: log which user hash is being used for comparison
                        try {
                            console.log('[AUTH DEBUG] login attempt for:', user.email, ' id:', user.id);
                            console.log('[AUTH DEBUG] hash preview:', user.password ? user.password.substring(0, 20) + '...' : null);
                        }
                        catch (e) {
                            console.error('[AUTH DEBUG] could not print debug info', e);
                        }
                        return [4 /*yield*/, bcrytp.compare(password, user.password)];
                    case 2:
                        validatePass = _a.sent();
                        console.log('[AUTH DEBUG] password compare result for id', user.id, validatePass);
                        if (!validatePass) {
                            this.logInfo('login', 'Login failed: Invalid password', { userId: user.id });
                            return [2 /*return*/, false];
                        }
                        _a.label = 3;
                    case 3:
                        _a.trys.push([3, 6, , 7]);
                        return [4 /*yield*/, this.userActionService.checkAndCreateAction(ActionType_enum_1.ActionTypeEnum.LOGIN, user.id)];
                    case 4:
                        loginAction = _a.sent();
                        this.logInfo('login', 'Login action processed', {
                            userId: user.id,
                            actionCreated: loginAction.created,
                            actionDetails: loginAction.created ? loginAction.action : loginAction.message
                        });
                        return [4 /*yield*/, this.userActionService.checkAndCreateAction(ActionType_enum_1.ActionTypeEnum.LOGIN_STREAK_5_DAYS, user.id)];
                    case 5:
                        loginStreakAction = _a.sent();
                        this.logInfo('login', 'Login streak action processed', {
                            userId: user.id,
                            actionCreated: loginStreakAction.created,
                            actionDetails: loginStreakAction.created ? loginStreakAction.action : loginStreakAction.message
                        });
                        return [3 /*break*/, 7];
                    case 6:
                        e_1 = _a.sent();
                        console.error('[AUTH ERROR] error during post-login actions', e_1 && e_1.stack ? e_1.stack : e_1);
                        throw e_1;
                    case 7:
                        this.logInfo('login', 'User logged in successfully', {
                            userId: user.id,
                            email: user.email
                        });
                        return [2 /*return*/, user];
                }
            });
        });
    };
    AuthService.prototype.loginUsername = function (userOrEmail) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.findForLogin(userOrEmail)];
                    case 1:
                        user = _a.sent();
                        if (!!user) {
                            return [2 /*return*/, user];
                        }
                        return [2 /*return*/, false];
                }
            });
        });
    };
    AuthService.prototype.findUserByEmail = function (email) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.findForLogin(email)];
                    case 1:
                        user = _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    AuthService.prototype.generateEmailConfirmationCode = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var user, code, mailOptions;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.findById(userId)];
                    case 1:
                        user = _a.sent();
                        if (!user) {
                            throw new Error('Usuario no encontrado');
                        }
                        if (user.isConfirm) {
                            return [2 /*return*/, { message: "El correo electrónico ya está confirmado" }];
                        }
                        code = Math.floor(100000 + Math.random() * 900000).toString();
                        return [4 /*yield*/, this.userRepository.update(userId, {
                                emailConfirmationCode: code,
                                emailConfirmationCodeGeneratedAt: new Date()
                            })];
                    case 2:
                        _a.sent();
                        mailOptions = {
                            from: fromEmails_enum_1.FromEmails.NoReply,
                            to: user.email,
                            subject: "Confirmá tu email",
                            html: "\n        <html>\n        <body>\n          <h1>C\u00F3digo para confirmar mail</h1>\n          <p>\u00A1Hola este es tu c\u00F3digo para confirmar!</p>\n          <table>\n          <tr>\n            ".concat(code
                                .split("")
                                .map(function (letter) { return "<td>".concat(letter, "</td>"); })
                                .join(""), "\n          </tr>\n        </table>\n          <p>Si no lo solicitaste, puedes ignorar este correo electr\u00F3nico.</p>\n          <p>\u00A1Gracias!</p>\n        </body>\n      </html>\n      ")
                        };
                        return [4 /*yield*/, this.emailService.sendEmail(mailOptions)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, { message: "Código de confirmación enviado" }];
                }
            });
        });
    };
    AuthService.prototype.confirmEmail = function (userId, code) {
        return __awaiter(this, void 0, void 0, function () {
            var user, now, expirationTime, mailOptions, updatedUser;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.findById(userId)];
                    case 1:
                        user = _a.sent();
                        if (!user) {
                            throw new common_1.BadRequestException('User not found');
                        }
                        if (user.emailConfirmationCode !== code) {
                            throw new common_1.BadRequestException('Invalid confirmation code');
                        }
                        now = new Date();
                        expirationTime = 10 * 60 * 1000;
                        if (now.getTime() - new Date(user.emailConfirmationCodeGeneratedAt).getTime() > expirationTime) {
                            throw new common_1.BadRequestException('Confirmation code expired');
                        }
                        return [4 /*yield*/, this.userRepository.update(userId, {
                                isConfirm: true,
                                emailConfirmationCode: null,
                                emailConfirmationCodeGeneratedAt: null
                            })];
                    case 2:
                        _a.sent();
                        mailOptions = {
                            from: fromEmails_enum_1.FromEmails.NoReply,
                            to: user.email,
                            subject: "Email confirmado",
                            html: "\n      <html>\n      <body>\n        <h1>Email confirmado con \u00E9xito</h1>\n        <p>\u00A1Hola este mail es para avisarte que tu email fue confirmado con \u00E9xito!</p>\n        <table>\n      </table>\n        <p>Si no fuiste t\u00FA, puedes contactarnos.</p>\n        <p>\u00A1Gracias!</p>\n      </body>\n    </html>\n    "
                        };
                        return [4 /*yield*/, this.emailService.sendEmail(mailOptions)];
                    case 3:
                        _a.sent();
                        return [4 /*yield*/, this.userRepository.findById(userId)];
                    case 4:
                        updatedUser = _a.sent();
                        return [2 /*return*/, updatedUser];
                }
            });
        });
    };
    AuthService.prototype.register = function (registerData, image) {
        return __awaiter(this, void 0, void 0, function () {
            var existingGoogleUser, _a, _b, user, existingAppleUser, _c, _d, user, emailInUse, usernameInUse, _e, _f, user;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        if (!registerData.google_user) return [3 /*break*/, 10];
                        return [4 /*yield*/, this.userRepository.findUserByGoogleEmail(registerData.email, registerData.google_user)];
                    case 1:
                        existingGoogleUser = _g.sent();
                        if (existingGoogleUser) {
                            throw new common_1.BadRequestException(["El email de Google ya está en uso"]);
                        }
                        _a = registerData;
                        if (!image) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.imageRepository.create(image)];
                    case 2:
                        _b = (_g.sent()).id;
                        return [3 /*break*/, 4];
                    case 3:
                        _b = 1;
                        _g.label = 4;
                    case 4:
                        _a.image_id = _b;
                        registerData.isConfirm = true; // Google Users are always confirmed
                        return [4 /*yield*/, this.userRepository.register(registerData)];
                    case 5:
                        user = _g.sent();
                        return [4 /*yield*/, this.userRoleRepository.saveUserRole(user.id, registerData.role_id)];
                    case 6:
                        _g.sent();
                        if (!!registerData.uid) return [3 /*break*/, 8];
                        return [4 /*yield*/, this.update(user.id, { uid: user.id }, null)];
                    case 7:
                        _g.sent();
                        _g.label = 8;
                    case 8: return [4 /*yield*/, this.userRepository.findById(user.id)];
                    case 9: return [2 /*return*/, _g.sent()];
                    case 10:
                        if (!registerData.apple_user) return [3 /*break*/, 20];
                        return [4 /*yield*/, this.userRepository.findUserByAppleEmail(registerData.email, registerData.apple_user)];
                    case 11:
                        existingAppleUser = _g.sent();
                        if (existingAppleUser) {
                            throw new common_1.BadRequestException(["El email de Apple ya está en uso"]);
                        }
                        _c = registerData;
                        if (!image) return [3 /*break*/, 13];
                        return [4 /*yield*/, this.imageRepository.create(image)];
                    case 12:
                        _d = (_g.sent()).id;
                        return [3 /*break*/, 14];
                    case 13:
                        _d = 1;
                        _g.label = 14;
                    case 14:
                        _c.image_id = _d;
                        registerData.isConfirm = true; // Apple Users are always confirmed
                        return [4 /*yield*/, this.userRepository.register(registerData)];
                    case 15:
                        user = _g.sent();
                        return [4 /*yield*/, this.userRoleRepository.saveUserRole(user.id, registerData.role_id)];
                    case 16:
                        _g.sent();
                        if (!!registerData.uid) return [3 /*break*/, 18];
                        return [4 /*yield*/, this.update(user.id, { uid: user.id }, null)];
                    case 17:
                        _g.sent();
                        _g.label = 18;
                    case 18: return [4 /*yield*/, this.userRepository.findById(user.id)];
                    case 19: return [2 /*return*/, _g.sent()];
                    case 20: return [4 /*yield*/, this.userRepository.findUsername(registerData.email)];
                    case 21:
                        emailInUse = _g.sent();
                        return [4 /*yield*/, this.userRepository.findUsername(registerData.username)];
                    case 22:
                        usernameInUse = _g.sent();
                        if (emailInUse) {
                            throw new common_1.BadRequestException(["El email ya está en uso"]);
                        }
                        if (usernameInUse) {
                            throw new common_1.BadRequestException(["El usuario ya está en uso"]);
                        }
                        _e = registerData;
                        if (!image) return [3 /*break*/, 24];
                        return [4 /*yield*/, this.imageRepository.create(image)];
                    case 23:
                        _f = (_g.sent()).id;
                        return [3 /*break*/, 25];
                    case 24:
                        _f = 1;
                        _g.label = 25;
                    case 25:
                        _e.image_id = _f;
                        return [4 /*yield*/, this.userRepository.register(registerData)];
                    case 26:
                        user = _g.sent();
                        return [4 /*yield*/, this.userRoleRepository.saveUserRole(user.id, registerData.role_id)];
                    case 27:
                        _g.sent();
                        if (!!registerData.uid) return [3 /*break*/, 29];
                        return [4 /*yield*/, this.update(user.id, { uid: user.id }, null)];
                    case 28:
                        _g.sent();
                        _g.label = 29;
                    case 29: return [4 /*yield*/, this.userRepository.findById(user.id)];
                    case 30: return [2 /*return*/, _g.sent()];
                }
            });
        });
    };
    AuthService.prototype.update = function (id, request, file) {
        return __awaiter(this, void 0, void 0, function () {
            var user, _a, img;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.userRepository.update(id, request)];
                    case 1:
                        user = _b.sent();
                        if (!file) return [3 /*break*/, 9];
                        if (!(user.image_id != 1)) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.deleteFirebase(user.image_id)];
                    case 2:
                        _a = _b.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        _a = null;
                        _b.label = 4;
                    case 4:
                        _a;
                        if (!(user.image_id && user.image_id != 1)) return [3 /*break*/, 6];
                        return [4 /*yield*/, this.imageRepository.update(user.image_id, file)];
                    case 5:
                        _b.sent();
                        return [3 /*break*/, 9];
                    case 6: return [4 /*yield*/, this.imageRepository.create(file)];
                    case 7:
                        img = _b.sent();
                        return [4 /*yield*/, this.userRepository.update(id, { image_id: img.id })];
                    case 8:
                        user = _b.sent();
                        _b.label = 9;
                    case 9: return [4 /*yield*/, this.userRepository.findById(id)];
                    case 10: return [2 /*return*/, _b.sent()];
                }
            });
        });
    };
    AuthService.prototype.updateDeviceToken = function (id, token) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.update(id, { device_token: token })];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.userRepository.findById(id)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AuthService.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var user, _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.userRepository.findById(id)];
                    case 1:
                        user = _b.sent();
                        return [4 /*yield*/, this.userInteractionService.deleteInteractionsForUser(user.id)];
                    case 2:
                        _b.sent();
                        return [4 /*yield*/, this.userActionService.deleteActionsByUserId(user.id)];
                    case 3:
                        _b.sent();
                        return [4 /*yield*/, this.userRepository["delete"](id)];
                    case 4:
                        _b.sent();
                        if (!(user.image_id != 1)) return [3 /*break*/, 6];
                        return [4 /*yield*/, this.deleteFirebase(user.image_id)];
                    case 5:
                        _a = _b.sent();
                        return [3 /*break*/, 7];
                    case 6:
                        _a = null;
                        _b.label = 7;
                    case 7:
                        _a;
                        return [2 /*return*/, { statusCode: 200, message: "removed" }];
                }
            });
        });
    };
    AuthService.prototype.deleteFirebase = function (image_id) {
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
    AuthService.prototype.forgotPassword = function (email) {
        return __awaiter(this, void 0, void 0, function () {
            var user, date, token, mailOptions;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.findUsername(email)];
                    case 1:
                        user = _a.sent();
                        if (!user)
                            throw new common_1.HttpException("No existe usuario", common_1.HttpStatus.NOT_FOUND);
                        date = new Date().toLocaleString("es", {
                            day: "numeric",
                            month: "long",
                            year: "numeric"
                        });
                        if (!(user.userRole && user.userRole[0] && user.userRole[0].role_id == 2)) return [3 /*break*/, 2];
                        token = (Math.random() + 1)
                            .toString(36)
                            .substring(7)
                            .toUpperCase()
                            .substring(0, 5);
                        return [3 /*break*/, 4];
                    case 2: return [4 /*yield*/, bcrytp.hash("remember".concat(email).concat(Date.now()), 12)];
                    case 3:
                        token = _a.sent();
                        _a.label = 4;
                    case 4: return [4 /*yield*/, this.userRepository.update(user.id, { remember_token: token })];
                    case 5:
                        _a.sent();
                        mailOptions = {
                            from: fromEmails_enum_1.FromEmails.NoReply,
                            to: email,
                            subject: "Código de reinicio de contraseña",
                            html: "\n      <html>\n      <body>\n        <h1>C\u00F3digo de recuperaci\u00F3n de contrase\u00F1a</h1>\n        <p>\u00A1Hola este es tu c\u00F3digo de recuperaci\u00F3n!</p>\n        <table>\n        <tr>\n          ".concat(token
                                .split("")
                                .map(function (letter) { return "<td>".concat(letter, "</td>"); })
                                .join(""), "\n        </tr>\n      </table>\n        <p>Si no lo solicitaste, puedes ignorar este correo electr\u00F3nico.</p>\n        <p>\u00A1Gracias!</p>\n      </body>\n    </html>\n    ")
                        };
                        return [4 /*yield*/, this.emailService.sendEmail(mailOptions)];
                    case 6:
                        _a.sent();
                        return [2 /*return*/, token];
                }
            });
        });
    };
    AuthService.prototype.validateRecoveryToken = function (token) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userRepository.validateRecoveryToken(token)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AuthService.prototype.updatePassToken = function (id, request) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (request.password != request.repeat_password)
                            throw new common_1.BadRequestException(["Contraseñas no coinciden"]);
                        return [4 /*yield*/, this.userRepository.updatePassToken(id, request.password)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    var AuthService_1;
    AuthService = AuthService_1 = __decorate([
        (0, common_1.Injectable)()
    ], AuthService);
    return AuthService;
}());
exports.AuthService = AuthService;
