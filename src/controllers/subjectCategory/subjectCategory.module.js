"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.SubjectCategoryModule = void 0;
var common_1 = require("@nestjs/common");
var subjectCategory_service_1 = require("./subjectCategory.service");
var passport_1 = require("@nestjs/passport");
var subjectCategory_controller_1 = require("./subjectCategory.controller");
var shared_module_1 = require("../../modules/shared/shared.module");
var SubjectCategoryModule = /** @class */ (function () {
    function SubjectCategoryModule() {
    }
    SubjectCategoryModule = __decorate([
        (0, common_1.Module)({
            controllers: [subjectCategory_controller_1.SubjectCategoryController],
            imports: [passport_1.PassportModule, shared_module_1.SharedModule],
            providers: [subjectCategory_service_1.SubjectCategoryService]
        })
    ], SubjectCategoryModule);
    return SubjectCategoryModule;
}());
exports.SubjectCategoryModule = SubjectCategoryModule;
