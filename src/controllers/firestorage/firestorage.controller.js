"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
exports.__esModule = true;
exports.FirestorageController = void 0;
var common_1 = require("@nestjs/common");
var platform_express_1 = require("@nestjs/platform-express");
var FirestorageController = /** @class */ (function () {
    function FirestorageController(firestorageService) {
        this.firestorageService = firestorageService;
    }
    // @Post()
    // create(@Body() createFirestorageDto: CreateFirestorageDto) {
    //   return this.firestorageService.create(createFirestorageDto);
    // }
    FirestorageController.prototype.findAll = function () {
        return this.firestorageService.findAll();
    };
    FirestorageController.prototype.uploadFile = function (bucket, file) {
        return this.firestorageService.uploadFile(bucket, file);
    };
    FirestorageController.prototype.update = function (id, updateFirestorageDto) {
        return this.firestorageService.update(+id, updateFirestorageDto);
    };
    FirestorageController.prototype.remove = function (bucket) {
        return this.firestorageService.remove(bucket);
    };
    __decorate([
        (0, common_1.Get)()
    ], FirestorageController.prototype, "findAll");
    __decorate([
        (0, common_1.Post)(':bucket'),
        (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file')),
        __param(0, (0, common_1.Param)('bucket')),
        __param(1, (0, common_1.UploadedFile)())
    ], FirestorageController.prototype, "uploadFile");
    __decorate([
        (0, common_1.Patch)(':id'),
        __param(0, (0, common_1.Param)('id')),
        __param(1, (0, common_1.Body)())
    ], FirestorageController.prototype, "update");
    __decorate([
        (0, common_1.Delete)('delete'),
        __param(0, (0, common_1.Query)('bucket'))
    ], FirestorageController.prototype, "remove");
    FirestorageController = __decorate([
        (0, common_1.Controller)('firestorage')
    ], FirestorageController);
    return FirestorageController;
}());
exports.FirestorageController = FirestorageController;
