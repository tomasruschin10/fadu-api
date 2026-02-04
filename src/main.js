"use strict";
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
require("./config.loader");
var core_1 = require("@nestjs/core");
var app_module_1 = require("./app.module");
var nestjs_winston_1 = require("@payk/nestjs-winston");
var config = require("config");
var swagger_1 = require("@nestjs/swagger");
var admin = require("firebase-admin");
var e = require("express");
var fs = require("fs");
var http = require("http");
var https = require("https");
var platform_express_1 = require("@nestjs/platform-express");
var common_1 = require("@nestjs/common");
var crPath = '/home/nodejs/public.crt';
var pkPath = '/home/nodejs/private.key';
function normalizePrivateKey(value) {
    if (!value)
        return value;
    var trimmed = value.trim();
    var unquoted = (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
        (trimmed.startsWith("'") && trimmed.endsWith("'"))
        ? trimmed.slice(1, -1)
        : trimmed;
    var withNewlines = unquoted
        .replace(/\\\\n/g, '\n')
        .replace(/\\n/g, '\n')
        .replace(/\r/g, '');
    if (/BEGIN [A-Z ]*PRIVATE KEY/.test(withNewlines)) {
        return withNewlines;
    }
    try {
        var decoded = Buffer.from(withNewlines, 'base64').toString('utf8').replace(/\r/g, '');
        if (/BEGIN [A-Z ]*PRIVATE KEY/.test(decoded)) {
            return decoded.endsWith('\n') ? decoded : "".concat(decoded, "\n");
        }
    }
    catch (_a) {
        // fall through to original
    }
    if (/BEGIN [A-Z ]*PRIVATE KEY/.test(withNewlines)) {
        return withNewlines.endsWith('\n') ? withNewlines : "".concat(withNewlines, "\n");
    }
    return withNewlines;
}
function bootstrap() {
    return __awaiter(this, void 0, void 0, function () {
        var express, app, url, options, adminConfig, document, port, optionsNest;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    express = e();
                    return [4 /*yield*/, core_1.NestFactory.create(app_module_1.AppModule, new platform_express_1.ExpressAdapter(express))];
                case 1:
                    app = _a.sent();
                    url = config.get("server.url");
                    options = new swagger_1.DocumentBuilder()
                        .addServer(url)
                        .setTitle('Api Fadu')
                        .setDescription('Api de Fadu para diversas fuentes')
                        .setVersion('1.0')
                        .addBearerAuth()
                        .build();
                    adminConfig = {
                        "projectId": config.get("firebase.projectId"),
                        "privateKey": normalizePrivateKey(config.get("private.private_key")),
                        "clientEmail": config.get("private.client_email")
                    };
                    // Initialize the firebase admin app
                    admin.initializeApp({
                        credential: admin.credential.cert(adminConfig),
                        databaseURL: config.get("firebase.databaseURL")
                    });
                    document = swagger_1.SwaggerModule.createDocument(app, options);
                    swagger_1.SwaggerModule.setup('docs', app, document);
                    port = process.env.PORT || parseInt(config.get("server.port"));
                    app.enableCors({
                        origin: '*'
                    });
                    app.useLogger(app.get(nestjs_winston_1.WINSTON_MODULE_NEST_PROVIDER));
                    app.useGlobalPipes(new common_1.ValidationPipe());
                    return [4 /*yield*/, app.init()];
                case 2:
                    _a.sent();
                    express.use(function (req, res, next) {
                        try {
                            if (req.path === '/auth/login') {
                                console.log('[REQ DEBUG] %s %s body=%o headers=%o', req.method, req.path, req.body, {
                                    'content-type': req.headers['content-type']
                                });
                            }
                        }
                        catch (e) {
                            console.error('[REQ DEBUG] error logging request', e);
                        }
                        next();
                    });
                    http.createServer(express).listen(port || 5000);
                    optionsNest = {};
                    if (fs.existsSync(crPath) && fs.existsSync(pkPath)) {
                        optionsNest = {
                            cert: fs.readFileSync(crPath),
                            key: fs.readFileSync(pkPath)
                        };
                        https.createServer(optionsNest, express).listen(443);
                    }
                    return [2 /*return*/];
            }
        });
    });
}
bootstrap();
