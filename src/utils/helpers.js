"use strict";
exports.__esModule = true;
exports.parseDate = void 0;
var parseDate = function (dateString) {
    var _a = dateString.split('-').map(Number), day = _a[0], month = _a[1], year = _a[2];
    return new Date(year, month - 1, day);
};
exports.parseDate = parseDate;
