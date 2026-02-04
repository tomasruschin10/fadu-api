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
exports.seedActionTypes = void 0;
var action_type_entity_1 = require("../models/action-type.entity");
var ActionType_enum_1 = require("../controllers/actionType/ActionType.enum");
var seedActionTypes = function (connection) { return __awaiter(void 0, void 0, void 0, function () {
    var actionTypeRepository, actionTypes, _i, actionTypes_1, actionType, existingActionType;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                actionTypeRepository = connection.getRepository(action_type_entity_1.ActionType);
                actionTypes = [
                    { type: ActionType_enum_1.ActionTypeEnum.LOGIN, name: 'Logearse', description: 'Usuario se logea en la plataforma (limitado a uno por dia)', points: 0 },
                    { type: ActionType_enum_1.ActionTypeEnum.ADD_OPINION, name: 'Agregar una opinión sobre una materia', description: 'Usuario agrega una opinión sobre una materia', points: 10 },
                    { type: ActionType_enum_1.ActionTypeEnum.UPLOAD_RESOURCE, name: 'Subir un recurso o producto al Mercado FADU', description: 'Usuario sube un recurso o producto al Mercado FADU', points: 40 },
                    { type: ActionType_enum_1.ActionTypeEnum.CONTACT_MARKETPLACE, name: 'Contactar a alguien en el Mercado FADU', description: 'Usuario contacta a alguien en el Mercado FADU', points: 20 },
                    { type: ActionType_enum_1.ActionTypeEnum.INTERACT_DISCOUNT, name: 'Interactuar con un descuento disponible', description: 'Usuario interactúa con un descuento disponible', points: 20 },
                    { type: ActionType_enum_1.ActionTypeEnum.COMPLETE_ACADEMIC_YEAR_1, name: 'Completar 1° año académico', description: 'Usuario completa el primer año académico', points: 50 },
                    { type: ActionType_enum_1.ActionTypeEnum.COMPLETE_ACADEMIC_YEAR_2, name: 'Completar 2° año académico', description: 'Usuario completa el segundo año académico', points: 60 },
                    { type: ActionType_enum_1.ActionTypeEnum.COMPLETE_ACADEMIC_YEAR_3, name: 'Completar 3° año académico', description: 'Usuario completa el tercer año académico', points: 70 },
                    { type: ActionType_enum_1.ActionTypeEnum.COMPLETE_ACADEMIC_YEAR_4, name: 'Completar 4° año académico', description: 'Usuario completa el cuarto año académico', points: 80 },
                    { type: ActionType_enum_1.ActionTypeEnum.COMPLETE_ACADEMIC_YEAR_5, name: 'Completar 5° año académico', description: 'Usuario completa el quinto año académico', points: 90 },
                    { type: ActionType_enum_1.ActionTypeEnum.MOST_ACTIVE_USER, name: 'Ser el usuario más activo del mes', description: 'Usuario es el más activo del mes', points: 200 },
                    { type: ActionType_enum_1.ActionTypeEnum.ACHIEVE_10_OPINIONS, name: 'Lograr 10 opiniones cargadas', description: 'Usuario logra cargar 10 opiniones', points: 100 },
                    { type: ActionType_enum_1.ActionTypeEnum.INVITE_FRIEND, name: 'Invitar a un amigo que se registre', description: 'Usuario invita a un amigo que se registra', points: 60 },
                    { type: ActionType_enum_1.ActionTypeEnum.LOGIN_STREAK_5_DAYS, name: 'Entrar 5 días seguidos a la app', description: 'Usuario entra 5 días seguidos a la app', points: 50 },
                    { type: ActionType_enum_1.ActionTypeEnum.FIRST_OPINION_ON_SUBJECT, name: 'Ser el primero en opinar sobre una materia', description: 'Usuario es el primero en opinar sobre una materia', points: 50 },
                    { type: ActionType_enum_1.ActionTypeEnum.COMPLETE_PROFILE, name: 'Completar el perfil', description: 'Usuario completa su perfil', points: 40 },
                    { type: ActionType_enum_1.ActionTypeEnum.PARTICIPATE_FORUM, name: 'Participar en un foro o debate', description: 'Usuario participa en un foro o debate', points: 20 },
                    { type: ActionType_enum_1.ActionTypeEnum.ADD_SUBJECT_NOTE, name: 'Agregar nota de una materia', description: 'Usuario agrega una nota de una materia', points: 15 },
                    { type: ActionType_enum_1.ActionTypeEnum.COMMENT_OPINION, name: 'Comentar o responder una opinión', description: 'Usuario comenta o responde una opinión', points: 10 },
                    { type: ActionType_enum_1.ActionTypeEnum.PROFILE_BONUS, name: 'Bonus de acciones: perfil + opiniones + publicacion mercado', description: 'Usuario completa su perfil, carga opiniones y realiza una publicación en el mercado', points: 100 },
                ];
                _i = 0, actionTypes_1 = actionTypes;
                _a.label = 1;
            case 1:
                if (!(_i < actionTypes_1.length)) return [3 /*break*/, 5];
                actionType = actionTypes_1[_i];
                return [4 /*yield*/, actionTypeRepository.findOne({ where: { type: actionType.type } })];
            case 2:
                existingActionType = _a.sent();
                if (!!existingActionType) return [3 /*break*/, 4];
                return [4 /*yield*/, actionTypeRepository.save(actionTypeRepository.create(actionType))];
            case 3:
                _a.sent();
                _a.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5:
                console.log('Action types seeded successfully');
                return [2 /*return*/];
        }
    });
}); };
exports.seedActionTypes = seedActionTypes;
