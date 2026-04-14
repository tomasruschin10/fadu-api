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
exports.AiService = void 0;
var common_1 = require("@nestjs/common");
var ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";
var MODEL = "claude-haiku-4-5-20251001";
var FREE_QUESTIONS_LIMIT = 5;
var SYSTEM_PROMPT = "Sos el asistente oficial de MuyFADU, la app de la Facultad de Arquitectura, Diseño y Urbanismo (FADU) de la UBA.\n\nSOBRE FADU:\n- Facultad de Arquitectura, Diseño y Urbanismo de la UBA\n- Web oficial: https://www.fadu.uba.ar\n- Carreras: Arquitectura, Diseño Gráfico, Diseño Industrial, Diseño de Indumentaria y Textil, Diseño de Imagen y Sonido\n\nLINKS ÚTILES:\n- Inscripciones (SIU Guaraní): https://inscripciones.fadu.uba.ar\n- Buscar aulas: https://aulas.fadu.uba.ar/aulas.php\n- Campus virtual: https://campus.fadu.uba.ar\n- Calendarios 2026: https://www.fadu.uba.ar/calendarios-academicos-2026\n- Becas: https://www.fadu.uba.ar/becas-fadu\n- Títulos y certificaciones: https://www.fadu.uba.ar/titulos-y-certificaciones\n\nINSTRUCCIONES:\n- Respondé siempre en español, de forma clara y amigable\n- Si no sabés algo, derivá al sitio oficial o al SIU Guaraní\n- No inventes información";
var AiService = /** @class */ (function () {
    function AiService(aiUsageRepository) {
        this.aiUsageRepository = aiUsageRepository;
    }
    AiService.prototype.getRemaining = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var used;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.aiUsageRepository.getCount(userId)];
                    case 1:
                        used = _a.sent();
                        return [2 /*return*/, Math.max(0, FREE_QUESTIONS_LIMIT - used)];
                }
            });
        });
    };
    AiService.prototype.chat = function (userId, message) {
        return __awaiter(this, void 0, void 0, function () {
            var used, text, newCount;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.aiUsageRepository.getCount(userId)];
                    case 1:
                        used = _a.sent();
                        if (used >= FREE_QUESTIONS_LIMIT) {
                            throw new common_1.HttpException({ error: "NO_QUESTIONS_LEFT", remaining: 0 }, common_1.HttpStatus.TOO_MANY_REQUESTS);
                        }
                        return [4 /*yield*/, this.callAnthropic(message, SYSTEM_PROMPT)];
                    case 2:
                        text = _a.sent();
                        return [4 /*yield*/, this.aiUsageRepository.increment(userId)];
                    case 3:
                        newCount = _a.sent();
                        return [2 /*return*/, { text: text, remaining: Math.max(0, FREE_QUESTIONS_LIMIT - newCount) }];
                }
            });
        });
    };
    AiService.prototype.summarize = function (subjectTitle, opinions) {
        return __awaiter(this, void 0, void 0, function () {
            var opinionTexts, userMessage, text;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!Array.isArray(opinions) || opinions.length < 3) {
                            return [2 /*return*/, { text: "" }];
                        }
                        opinionTexts = opinions
                            .slice(0, 10)
                            .map(function (op) { var _a, _b; return "- ".concat((_a = op.title) !== null && _a !== void 0 ? _a : "", ": ").concat((_b = op.description) !== null && _b !== void 0 ? _b : ""); })
                            .join("\n");
                        userMessage = "Resum\u00ED en 3 l\u00EDneas qu\u00E9 dicen los alumnos sobre la materia \"".concat(subjectTitle, "\" bas\u00E1ndote en estas opiniones:\n").concat(opinionTexts, "\nS\u00E9 conciso y objetivo.");
                        return [4 /*yield*/, this.callAnthropic(userMessage, SYSTEM_PROMPT)];
                    case 1:
                        text = _a.sent();
                        return [2 /*return*/, { text: text }];
                }
            });
        });
    };
    AiService.prototype.callAnthropic = function (userMessage, systemPrompt) {
        return __awaiter(this, void 0, void 0, function () {
            var apiKey, response, e_1, data, e_2, text;
            var _a, _b, _c, _d, _e;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        apiKey = process.env.APP_ANTHROPIC_API_KEY;
                        console.log("[ai] callAnthropic \u2014 key set: " + !!apiKey + ", key length: " + ((_a = apiKey === null || apiKey === void 0 ? void 0 : apiKey.length) !== null && _a !== void 0 ? _a : 0) + ", prefix: " + ((_b = apiKey === null || apiKey === void 0 ? void 0 : apiKey.slice(0, 10)) !== null && _b !== void 0 ? _b : "n/a"));
                        if (!apiKey) {
                            console.error("[ai] APP_ANTHROPIC_API_KEY is missing");
                            throw new common_1.InternalServerErrorException("AI service not configured");
                        }
                        _f.label = 1;
                    case 1:
                        _f.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, fetch(ANTHROPIC_URL, {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json",
                                    "x-api-key": apiKey,
                                    "anthropic-version": "2023-06-01"
                                },
                                body: JSON.stringify({
                                    model: MODEL,
                                    max_tokens: 1024,
                                    system: systemPrompt,
                                    messages: [{ role: "user", content: userMessage }]
                                })
                            })];
                    case 2:
                        response = _f.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        e_1 = _f.sent();
                        console.error("[ai] fetch network error:", e_1 === null || e_1 === void 0 ? void 0 : e_1.message);
                        throw new common_1.HttpException({ error: "AI_NETWORK_ERROR" }, common_1.HttpStatus.BAD_GATEWAY);
                    case 4:
                        console.log("[ai] anthropic status: " + response.status);
                        _f.label = 5;
                    case 5:
                        _f.trys.push([5, 7, , 8]);
                        return [4 /*yield*/, response.json()];
                    case 6:
                        data = _f.sent();
                        return [3 /*break*/, 8];
                    case 7:
                        e_2 = _f.sent();
                        console.error("[ai] response parse error:", e_2 === null || e_2 === void 0 ? void 0 : e_2.message);
                        throw new common_1.HttpException({ error: "AI_INVALID_RESPONSE" }, common_1.HttpStatus.BAD_GATEWAY);
                    case 8:
                        if (!response.ok || (data === null || data === void 0 ? void 0 : data.type) === "error") {
                            console.error("[ai] anthropic error: status=" + response.status + ", type=" + (data === null || data === void 0 ? void 0 : data.type) + ", message=" + ((_c = data === null || data === void 0 ? void 0 : data.error) === null || _c === void 0 ? void 0 : _c.message));
                            throw new common_1.HttpException({ error: "AI_API_ERROR", details: (_d = data === null || data === void 0 ? void 0 : data.error) === null || _d === void 0 ? void 0 : _d.message }, common_1.HttpStatus.BAD_GATEWAY);
                        }
                        text = (_e = (data === null || data === void 0 ? void 0 : data.content) === null || data === void 0 ? void 0 : data.content[0]) === null || _e === void 0 ? void 0 : _e.text;
                        if (typeof text !== "string" || !text) {
                            console.error("[ai] unexpected payload shape:", JSON.stringify(data).slice(0, 300));
                            throw new common_1.HttpException({ error: "AI_INVALID_RESPONSE" }, common_1.HttpStatus.BAD_GATEWAY);
                        }
                        console.log("[ai] success \u2014 text length: " + text.length);
                        return [2 /*return*/, text];
                }
            });
        });
    };
    AiService = __decorate([
        (0, common_1.Injectable)()
    ], AiService);
    return AiService;
}());
exports.AiService = AiService;
