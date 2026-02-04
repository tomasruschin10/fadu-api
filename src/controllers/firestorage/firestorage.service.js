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
exports.FirestorageService = void 0;
var common_1 = require("@nestjs/common");
var admin = require("firebase-admin");
var config = require("config");
var FirestorageService = /** @class */ (function () {
    function FirestorageService() {
        this.bucketUrl = config.get("firebase.storageBucket");
    }
    FirestorageService.prototype.create = function (createFirestorageDto) {
        return 'This action adds a new firestorage';
    };
    FirestorageService.prototype.findAll = function () {
        return "This action returns all firestorage";
    };
    FirestorageService.prototype.uploadFile = function (bucket, file, tm) {
        return __awaiter(this, void 0, void 0, function () {
            var time, storageRef, blobWriter;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        time = '';
                        tm ? time = tm : null;
                        return [4 /*yield*/, admin.storage().bucket(this.bucketUrl).file("".concat(bucket, "/").concat(time + file.originalname))];
                    case 1:
                        storageRef = _a.sent();
                        blobWriter = storageRef.createWriteStream({
                            metadata: {
                                contentType: file.mimetype
                            }
                        });
                        blobWriter.on('error', function (err) {
                            console.log(err);
                        });
                        blobWriter.on('finish', function () {
                            console.log('success');
                        });
                        blobWriter.end(file.buffer);
                        return [2 /*return*/, { url: storageRef.publicUrl(), name: "".concat(bucket, "/").concat(time + file.originalname) }];
                }
            });
        });
    };
    FirestorageService.prototype.uploadFiles = function (bucket, files, tm) {
        return __awaiter(this, void 0, void 0, function () {
            var uploadedFilesPromises, uploadedFiles;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        uploadedFilesPromises = files.map(function (file) { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, this.uploadFile(bucket, file, tm)];
                                case 1: return [2 /*return*/, _a.sent()];
                            }
                        }); }); });
                        return [4 /*yield*/, Promise.all(uploadedFilesPromises)];
                    case 1:
                        uploadedFiles = _a.sent();
                        return [2 /*return*/, uploadedFiles];
                }
            });
        });
    };
    FirestorageService.prototype.update = function (id, updateFirestorageDto) {
        return "This action updates a #".concat(id, " firestorage");
    };
    FirestorageService.prototype.remove = function (bucket) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, admin.storage().bucket(this.bucketUrl).file(bucket)["delete"]()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, "removed"];
                }
            });
        });
    };
    FirestorageService.getFileUrl = function (name) {
        return __awaiter(this, void 0, void 0, function () {
            var fileRef, url, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        fileRef = admin.storage().bucket(config.get("firebase.storageBucket")).file(name);
                        return [4 /*yield*/, fileRef.getSignedUrl({
                                action: "read",
                                expires: Date.now() + 7 * 24 * 60 * 60 * 1000
                            })];
                    case 1:
                        url = (_a.sent())[0];
                        return [2 /*return*/, url];
                    case 2:
                        error_1 = _a.sent();
                        console.error("Error obteniendo la URL del archivo:", error_1);
                        return [2 /*return*/, null];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    FirestorageService = __decorate([
        (0, common_1.Injectable)()
    ], FirestorageService);
    return FirestorageService;
}());
exports.FirestorageService = FirestorageService;
