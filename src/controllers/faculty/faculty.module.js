"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.FacultyModule = void 0;
var common_1 = require("@nestjs/common");
var shared_module_1 = require("../../modules/shared/shared.module");
var passport_1 = require("@nestjs/passport");
var firestorage_service_1 = require("../firestorage/firestorage.service");
var faculty_controller_1 = require("./faculty.controller");
var faculty_service_1 = require("./faculty.service");
var FacultyModule = /** @class */ (function () {
    function FacultyModule() {
    }
    FacultyModule = __decorate([
        (0, common_1.Module)({
            imports: [passport_1.PassportModule, shared_module_1.SharedModule],
            controllers: [faculty_controller_1.FacultyController],
            providers: [faculty_service_1.FacultyService, firestorage_service_1.FirestorageService]
        })
    ], FacultyModule);
    return FacultyModule;
}());
exports.FacultyModule = FacultyModule;
