"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.FacultyFilterMiddleware = void 0;
var common_1 = require("@nestjs/common");
var FacultyFilterMiddleware = /** @class */ (function () {
    function FacultyFilterMiddleware() {
    }
    FacultyFilterMiddleware.prototype.use = function (req, res, next) {
        // Aquí debes implementar la lógica para obtener el ID de la facultad
        // Puede ser desde un token JWT, headers, o parámetros de la URL
        var facultyId = this.getFacultyId(req);
        if (facultyId) {
            req['facultyId'] = facultyId;
        }
        next();
    };
    FacultyFilterMiddleware.prototype.getFacultyId = function (req) {
        // Implementa la lógica para extraer el ID de la facultad
        // Este es solo un ejemplo, ajústalo según tu implementación
        return req.headers['x-faculty-id'] ? Number(req.headers['x-faculty-id']) : null;
    };
    FacultyFilterMiddleware = __decorate([
        (0, common_1.Injectable)()
    ], FacultyFilterMiddleware);
    return FacultyFilterMiddleware;
}());
exports.FacultyFilterMiddleware = FacultyFilterMiddleware;
