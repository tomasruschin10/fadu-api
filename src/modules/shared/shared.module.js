"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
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
exports.SharedModule = void 0;
var common_1 = require("@nestjs/common");
var database_module_1 = require("../database/database.module");
var database_providers_1 = require("../database/providers/database.providers");
var repositories_providers_1 = require("./providers/repositories.providers");
var shared_service_1 = require("./shared.service");
var SharedModule = /** @class */ (function () {
    function SharedModule() {
    }
    SharedModule = __decorate([
        (0, common_1.Module)({
            imports: [database_module_1.DatabaseModule, common_1.HttpModule],
            providers: __spreadArray(__spreadArray([shared_service_1.SharedService], database_providers_1.databaseProviders, true), repositories_providers_1.repositories, true),
            exports: __spreadArray(__spreadArray([], repositories_providers_1.repositories, true), [shared_service_1.SharedService], false)
        })
    ], SharedModule);
    return SharedModule;
}());
exports.SharedModule = SharedModule;
