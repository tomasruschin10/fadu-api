"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ActionResponseDto = exports.ActionDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_transformer_1 = require("class-transformer");
var actionType_response_dto_1 = require("../../actionType/dto/actionType-response.dto");
var ActionDto = /** @class */ (function () {
    function ActionDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_transformer_1.Expose)()
    ], ActionDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)({ type: function () { return actionType_response_dto_1.ActionTypeResponseDto; } }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return actionType_response_dto_1.ActionTypeResponseDto; })
    ], ActionDto.prototype, "type");
    return ActionDto;
}());
exports.ActionDto = ActionDto;
var ActionResponseDto = /** @class */ (function (_super) {
    __extends(ActionResponseDto, _super);
    function ActionResponseDto() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return ActionResponseDto;
}(ActionDto));
exports.ActionResponseDto = ActionResponseDto;
