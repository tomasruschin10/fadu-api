"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ModalModule = void 0;
var common_1 = require("@nestjs/common");
var modal_controller_1 = require("./modal.controller");
var modal_service_1 = require("./modal.service");
var shared_module_1 = require("../../modules/shared/shared.module");
var passport_1 = require("@nestjs/passport");
var firestorage_service_1 = require("../firestorage/firestorage.service");
var ModalModule = /** @class */ (function () {
    function ModalModule() {
    }
    ModalModule = __decorate([
        (0, common_1.Module)({
            imports: [passport_1.PassportModule, shared_module_1.SharedModule],
            controllers: [modal_controller_1.ModalController],
            providers: [modal_service_1.ModalService, firestorage_service_1.FirestorageService]
        })
    ], ModalModule);
    return ModalModule;
}());
exports.ModalModule = ModalModule;
