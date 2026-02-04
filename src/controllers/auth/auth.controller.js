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
exports.AuthController = void 0;
var common_1 = require("@nestjs/common");
var jwt = require("jsonwebtoken");
var nestjs_winston_1 = require("@payk/nestjs-winston");
var config = require("config");
var swagger_1 = require("@nestjs/swagger");
var jwt_auth_guard_1 = require("./jwt-auth.guard");
var local_auth_guard_1 = require("./local-auth.guard");
var passport_jwt_1 = require("passport-jwt");
var AuthUserDto_dto_1 = require("./dto/AuthUserDto.dto");
var platform_express_1 = require("@nestjs/platform-express");
var fromEmails_enum_1 = require("../email/fromEmails.enum");
var AuthController = /** @class */ (function () {
    function AuthController(authService, firestorageService, emailService) {
        this.authService = authService;
        this.firestorageService = firestorageService;
        this.emailService = emailService;
        this.logger = new nestjs_winston_1.WinstonLogger(AuthController_1.name);
    }
    AuthController_1 = AuthController;
    AuthController.prototype.login = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                res.status(common_1.HttpStatus.OK).json({ token: req.user });
                return [2 /*return*/];
            });
        });
    };
    AuthController.prototype.validateToken = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var token, data, response, newToken;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        token = passport_jwt_1.ExtractJwt.fromAuthHeaderAsBearerToken();
                        data = jwt.decode(token(req));
                        return [4 /*yield*/, this.authService.loginUsername(data.userData.username)];
                    case 1:
                        response = _a.sent();
                        if (!res) {
                            throw new common_1.UnauthorizedException();
                        }
                        return [4 /*yield*/, this.generateToken(response)];
                    case 2:
                        newToken = _a.sent();
                        return [2 /*return*/, res.status(common_1.HttpStatus.OK).json({ token: newToken })];
                }
            });
        });
    };
    // @UseGuards(JwtAuthGuard)
    AuthController.prototype.register = function (req, file, res) {
        return __awaiter(this, void 0, void 0, function () {
            var registerBody, fileUploaded, user, error_1, token;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        registerBody = req;
                        return [4 /*yield*/, this.uploadFile(file)];
                    case 1:
                        fileUploaded = _a.sent();
                        return [4 /*yield*/, this.authService.register(registerBody, fileUploaded)];
                    case 2:
                        user = _a.sent();
                        _a.label = 3;
                    case 3:
                        _a.trys.push([3, 5, , 6]);
                        return [4 /*yield*/, this.sendRegistrationEmail(user.email, user.username)];
                    case 4:
                        _a.sent();
                        return [3 /*break*/, 6];
                    case 5:
                        error_1 = _a.sent();
                        console.error("Error sending email: ".concat(error_1.message));
                        return [3 /*break*/, 6];
                    case 6: return [4 /*yield*/, this.generateToken(user)];
                    case 7:
                        token = _a.sent();
                        return [2 /*return*/, res.status(common_1.HttpStatus.OK).json({ token: token })];
                }
            });
        });
    };
    AuthController.prototype.update = function (id, req, file) {
        return __awaiter(this, void 0, void 0, function () {
            var updateBody, fileUploaded;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        updateBody = req;
                        return [4 /*yield*/, this.uploadFile(file)];
                    case 1:
                        fileUploaded = _a.sent();
                        return [4 /*yield*/, this.authService.update(id, updateBody, fileUploaded)];
                    case 2: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AuthController.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.authService["delete"](id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AuthController.prototype.updateDeviceToken = function (id, req) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!req.token)
                            throw new common_1.BadRequestException(["token is required and can not be empty"]);
                        return [4 /*yield*/, this.authService.updateDeviceToken(id, req.token)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AuthController.prototype.rememberPass = function (req) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.authService.forgotPassword(req.email)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AuthController.prototype.deleteToken = function (token) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.authService.validateRecoveryToken(token)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AuthController.prototype.updatePassToken = function (req, id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.authService.updatePassToken(id, req)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AuthController.prototype.confirmEmail = function (id, body, res) {
        return __awaiter(this, void 0, void 0, function () {
            var user, token;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!body.code) {
                            throw new common_1.BadRequestException('Confirmation code is required');
                        }
                        return [4 /*yield*/, this.authService.confirmEmail(id, body.code)];
                    case 1:
                        user = _a.sent();
                        return [4 /*yield*/, this.generateToken(user)];
                    case 2:
                        token = _a.sent();
                        return [2 /*return*/, res.status(common_1.HttpStatus.OK).json({ token: token })];
                }
            });
        });
    };
    AuthController.prototype.generateEmailConfirmationCode = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.authService.generateEmailConfirmationCode(id)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AuthController.prototype.uploadFile = function (file) {
        return __awaiter(this, void 0, void 0, function () {
            var tm;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!file) return [3 /*break*/, 2];
                        tm = Date.now();
                        return [4 /*yield*/, this.firestorageService.uploadFile("users", file, tm)];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2: return [2 /*return*/, false];
                }
            });
        });
    };
    AuthController.prototype.generateToken = function (data) {
        return __awaiter(this, void 0, void 0, function () {
            var userData;
            return __generator(this, function (_a) {
                userData = __assign(__assign({}, data), { career_id: data.career_id || (data.career ? data.career.id : undefined) });
                return [2 /*return*/, jwt.sign({
                        userData: userData
                    }, config.get("keys.jwtKey"), {})];
            });
        });
    };
    AuthController.prototype.sendRegistrationEmail = function (email, username) {
        return __awaiter(this, void 0, void 0, function () {
            var mailOptions;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        mailOptions = {
                            from: fromEmails_enum_1.FromEmails.NoReply,
                            to: email,
                            subject: "¡Ya formás parte de MuyApp! - Registro exitoso",
                            html: this.generateRegistrationEmailTemplate(username, email)
                        };
                        return [4 /*yield*/, this.emailService.sendEmail(mailOptions)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AuthController.prototype.generateRegistrationEmailTemplate = function (username, email) {
        return "\n      <html>\n        <body>\n          <h1>\u00A1Te damos la bienvenida a MuyApp!</h1>\n          <p>\u00A1Hola ".concat(username, "!</p>\n          <p>\u00A1Ya est\u00E1s adentro! Tu cuenta est\u00E1 lista para usar, as\u00ED que ahora form\u00E1s parte de la comunidad de MuyApp. \uD83C\uDF89</p>\n          <p>Tus datos:</p>\n          <ul>\n            <li><strong>Usuario:</strong> ").concat(username, "</li>\n            <li><strong>Email:</strong> ").concat(email, "</li>\n          </ul>\n          <p>Gracias por sumarte. \u00A1Esperamos que te cope la app!</p>\n          <p>Si este registro no lo hiciste vos, tranqui, pod\u00E9s ignorar este mail.</p>\n          <p>Nos vemos en MuyApp. \uD83D\uDC4B</p>\n        </body>\n      </html>\n    ");
    };
    var AuthController_1;
    __decorate([
        (0, common_1.UseGuards)(local_auth_guard_1.LocalAuthGuard),
        (0, common_1.Post)("login"),
        (0, swagger_1.ApiParam)({ name: "userOrEmail", required: true }),
        (0, swagger_1.ApiParam)({ name: "password", required: true }),
        (0, swagger_1.ApiResponse)({ status: 500, description: "Server Error" }),
        (0, swagger_1.ApiResponse)({ status: 401, description: "Incorrect Data" }),
        (0, swagger_1.ApiResponse)({
            status: 200,
            description: "Authentication successful",
            type: AuthUserDto_dto_1.TokenDto
        }),
        __param(0, (0, common_1.Request)()),
        __param(1, (0, common_1.Response)())
    ], AuthController.prototype, "login");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Get)("validate-token"),
        (0, swagger_1.ApiResponse)({ status: 500, description: "Server Error" }),
        (0, swagger_1.ApiResponse)({ status: 401, description: "Not authenticated" }),
        (0, swagger_1.ApiResponse)({ status: 200, description: "Validated Token", type: AuthUserDto_dto_1.TokenDto }),
        __param(0, (0, common_1.Request)()),
        __param(1, (0, common_1.Response)())
    ], AuthController.prototype, "validateToken");
    __decorate([
        (0, common_1.Post)("register"),
        (0, swagger_1.ApiResponse)({ status: 500, description: "Server Error" }),
        (0, swagger_1.ApiResponse)({ status: 401, description: "Not authenticated" }),
        (0, swagger_1.ApiResponse)({ status: 400, description: "Incorrect Data" }),
        (0, swagger_1.ApiResponse)({
            status: 200,
            description: "Correct Registration",
            type: AuthUserDto_dto_1.authUserDto
        }),
        (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("image")),
        __param(0, (0, common_1.Body)()),
        __param(1, (0, common_1.UploadedFile)()),
        __param(2, (0, common_1.Response)())
    ], AuthController.prototype, "register");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Put)("update/:id"),
        (0, swagger_1.ApiParam)({ name: "id", required: true, description: "Record Identifier" }),
        (0, swagger_1.ApiResponse)({ status: 500, description: "Server Error" }),
        (0, swagger_1.ApiResponse)({ status: 401, description: "Not authenticated" }),
        (0, swagger_1.ApiResponse)({ status: 400, description: "Incorrect Data" }),
        (0, swagger_1.ApiResponse)({ status: 404, description: "Record not found" }),
        (0, swagger_1.ApiResponse)({
            status: 200,
            description: "Updated Registration",
            type: AuthUserDto_dto_1.authUserDto
        }),
        (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("image")),
        __param(0, (0, common_1.Param)("id")),
        __param(1, (0, common_1.Body)()),
        __param(2, (0, common_1.UploadedFile)())
    ], AuthController.prototype, "update");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Delete)("delete/:id"),
        (0, swagger_1.ApiParam)({ name: "id", required: true, description: "Record Identifier" }),
        (0, swagger_1.ApiResponse)({ status: 500, description: "Server Error" }),
        (0, swagger_1.ApiResponse)({ status: 401, description: "Not authenticated" }),
        (0, swagger_1.ApiResponse)({ status: 404, description: "Record not found" }),
        (0, swagger_1.ApiResponse)({ status: 200, description: "Record Removed" }),
        __param(0, (0, common_1.Param)("id"))
    ], AuthController.prototype, "delete");
    __decorate([
        (0, common_1.Put)("update-device-token/:id"),
        (0, swagger_1.ApiResponse)({ status: 500, description: "Server Error" }),
        (0, swagger_1.ApiResponse)({ status: 400, description: "Incorrect Data" }),
        (0, swagger_1.ApiResponse)({ status: 200, description: "Success" }),
        __param(0, (0, common_1.Param)("id")),
        __param(1, (0, common_1.Body)())
    ], AuthController.prototype, "updateDeviceToken");
    __decorate([
        (0, common_1.Post)("forgot-password"),
        (0, swagger_1.ApiResponse)({ status: 500, description: "Server Error" }),
        (0, swagger_1.ApiResponse)({ status: 400, description: "Incorrect Data" }),
        (0, swagger_1.ApiResponse)({ status: 200, description: "Success" }),
        __param(0, (0, common_1.Body)())
    ], AuthController.prototype, "rememberPass");
    __decorate([
        (0, common_1.Get)("validate-recovery-token"),
        (0, swagger_1.ApiQuery)({ name: "token", required: true, description: "Remember Token" }),
        (0, swagger_1.ApiResponse)({ status: 500, description: "Server Error" }),
        (0, swagger_1.ApiResponse)({ status: 400, description: "Incorrect Data" }),
        (0, swagger_1.ApiResponse)({ status: 200, description: "Success" }),
        __param(0, (0, common_1.Query)("token"))
    ], AuthController.prototype, "deleteToken");
    __decorate([
        (0, common_1.Put)("update-password/:id"),
        (0, swagger_1.ApiParam)({ name: "id", required: true, description: "Record Identifier" }),
        (0, swagger_1.ApiResponse)({ status: 500, description: "Server Error" }),
        (0, swagger_1.ApiResponse)({ status: 400, description: "Incorrect Data" }),
        (0, swagger_1.ApiResponse)({ status: 200, description: "Success" }),
        __param(0, (0, common_1.Body)()),
        __param(1, (0, common_1.Param)("id", common_1.ParseIntPipe))
    ], AuthController.prototype, "updatePassToken");
    __decorate([
        (0, common_1.Post)("confirm-email/:id"),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'User Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Email confirmed successfully' }),
        (0, swagger_1.ApiResponse)({ status: 400, description: 'Invalid or expired confirmation code' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'User not found' }),
        __param(0, (0, common_1.Param)('id')),
        __param(1, (0, common_1.Body)()),
        __param(2, (0, common_1.Response)())
    ], AuthController.prototype, "confirmEmail");
    __decorate([
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Put)("generate-email-confirmation-code/:id"),
        (0, swagger_1.ApiParam)({ name: 'id', required: true, description: 'User Identifier' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Email confirmation code generated successfully' }),
        (0, swagger_1.ApiResponse)({ status: 401, description: 'Not authenticated' }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'User not found' }),
        __param(0, (0, common_1.Param)('id'))
    ], AuthController.prototype, "generateEmailConfirmationCode");
    AuthController = AuthController_1 = __decorate([
        (0, swagger_1.ApiTags)("Auth"),
        (0, common_1.Controller)("auth")
    ], AuthController);
    return AuthController;
}());
exports.AuthController = AuthController;
