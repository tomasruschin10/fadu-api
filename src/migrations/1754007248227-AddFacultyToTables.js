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
exports.__esModule = true;
exports.AddFacultyToTables1754007248227 = void 0;
var AddFacultyToTables1754007248227 = /** @class */ (function () {
    function AddFacultyToTables1754007248227() {
        this.name = 'AddFacultyToTables1754007248227';
    }
    AddFacultyToTables1754007248227.prototype.up = function (queryRunner) {
        return __awaiter(this, void 0, void 0, function () {
            var tryQuery;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        tryQuery = function (sql) {
                            return __awaiter(this, void 0, void 0, function () {
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            _a.trys.push([0, 2, , 3]);
                                            return [4 /*yield*/, queryRunner.query(sql)];
                                        case 1:
                                            _a.sent();
                                            return [3 /*break*/, 3];
                                        case 2:
                                            var e = _a.sent();
                                            var msg = (e && e.message) ? e.message : '';
                                            if (!msg.includes('Duplicate column name') &&
                                                !msg.includes('Duplicate key name') &&
                                                !msg.includes('Duplicate foreign key constraint name') &&
                                                !msg.includes('already exists')) throw e;
                                            return [3 /*break*/, 3];
                                        case 3: return [2 /*return*/];
                                    }
                                });
                            });
                        };
                        return [4 /*yield*/, tryQuery("ALTER TABLE `events` ADD `faculty_id` int NULL")];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `modals` ADD `faculty_id` int NULL")];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `posts` ADD `faculty_id` int NULL")];
                    case 3:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `threads` ADD `faculty_id` int NULL")];
                    case 4:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `subject_categories` ADD `faculty_id` int NULL")];
                    case 5:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `subjects` ADD `faculty_id` int NULL")];
                    case 6:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `advertisements` ADD `faculty_id` int NULL")];
                    case 7:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `offers` ADD `faculty_id` int NULL")];
                    case 8:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `careers` ADD `faculty_id` int NULL")];
                    case 9:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `events` ADD CONSTRAINT `FK_33f03088041cd0dded147427991` FOREIGN KEY (`faculty_id`) REFERENCES `faculties`(`id`) ON DELETE CASCADE ON UPDATE CASCADE")];
                    case 10:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `modals` ADD CONSTRAINT `FK_d6fbcf44a0a1fde899469b63c5e` FOREIGN KEY (`faculty_id`) REFERENCES `faculties`(`id`) ON DELETE CASCADE ON UPDATE CASCADE")];
                    case 11:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `posts` ADD CONSTRAINT `FK_92f16f2ce5baf8b68d4850e4540` FOREIGN KEY (`faculty_id`) REFERENCES `faculties`(`id`) ON DELETE CASCADE ON UPDATE CASCADE")];
                    case 12:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `threads` ADD CONSTRAINT `FK_b66e43580053c136a02b91157fe` FOREIGN KEY (`faculty_id`) REFERENCES `faculties`(`id`) ON DELETE CASCADE ON UPDATE CASCADE")];
                    case 13:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `subject_categories` ADD CONSTRAINT `FK_03c9eec4b763f92a675beb28381` FOREIGN KEY (`faculty_id`) REFERENCES `faculties`(`id`) ON DELETE CASCADE ON UPDATE CASCADE")];
                    case 14:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `subjects` ADD CONSTRAINT `FK_c67e26616875c3ea8dea66e99f0` FOREIGN KEY (`faculty_id`) REFERENCES `faculties`(`id`) ON DELETE CASCADE ON UPDATE CASCADE")];
                    case 15:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `advertisements` ADD CONSTRAINT `FK_d663e678cd8cf9aa434b0093bab` FOREIGN KEY (`faculty_id`) REFERENCES `faculties`(`id`) ON DELETE CASCADE ON UPDATE CASCADE")];
                    case 16:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `offers` ADD CONSTRAINT `FK_c3c9e87b3c9165e47a087894b7f` FOREIGN KEY (`faculty_id`) REFERENCES `faculties`(`id`) ON DELETE CASCADE ON UPDATE CASCADE")];
                    case 17:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `careers` ADD CONSTRAINT `FK_4af5b56f9ae9aa20cb082aa17cf` FOREIGN KEY (`faculty_id`) REFERENCES `faculties`(`id`) ON DELETE CASCADE ON UPDATE CASCADE")];
                    case 18:
                        _a.sent();
                        return [4 /*yield*/, tryQuery("ALTER TABLE `users` ADD CONSTRAINT `FK_a0842240f363f156f8ee9377fad` FOREIGN KEY (`faculty_id`) REFERENCES `faculties`(`id`) ON DELETE CASCADE ON UPDATE CASCADE")];
                    case 19:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AddFacultyToTables1754007248227.prototype.down = function (queryRunner) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, queryRunner.query("ALTER TABLE `users` DROP FOREIGN KEY `FK_a0842240f363f156f8ee9377fad`")];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `careers` DROP FOREIGN KEY `FK_4af5b56f9ae9aa20cb082aa17cf`")];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `offers` DROP FOREIGN KEY `FK_c3c9e87b3c9165e47a087894b7f`")];
                    case 3:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `advertisements` DROP FOREIGN KEY `FK_d663e678cd8cf9aa434b0093bab`")];
                    case 4:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `subjects` DROP FOREIGN KEY `FK_c67e26616875c3ea8dea66e99f0`")];
                    case 5:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `subject_categories` DROP FOREIGN KEY `FK_03c9eec4b763f92a675beb28381`")];
                    case 6:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `threads` DROP FOREIGN KEY `FK_b66e43580053c136a02b91157fe`")];
                    case 7:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `posts` DROP FOREIGN KEY `FK_92f16f2ce5baf8b68d4850e4540`")];
                    case 8:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `modals` DROP FOREIGN KEY `FK_d6fbcf44a0a1fde899469b63c5e`")];
                    case 9:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `events` DROP FOREIGN KEY `FK_33f03088041cd0dded147427991`")];
                    case 10:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `careers` DROP COLUMN `faculty_id`")];
                    case 11:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `offers` DROP COLUMN `faculty_id`")];
                    case 12:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `advertisements` DROP COLUMN `faculty_id`")];
                    case 13:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `subjects` DROP COLUMN `faculty_id`")];
                    case 14:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `subject_categories` DROP COLUMN `faculty_id`")];
                    case 15:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `threads` DROP COLUMN `faculty_id`")];
                    case 16:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `posts` DROP COLUMN `faculty_id`")];
                    case 17:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `modals` DROP COLUMN `faculty_id`")];
                    case 18:
                        _a.sent();
                        return [4 /*yield*/, queryRunner.query("ALTER TABLE `events` DROP COLUMN `faculty_id`")];
                    case 19:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    return AddFacultyToTables1754007248227;
}());
exports.AddFacultyToTables1754007248227 = AddFacultyToTables1754007248227;
