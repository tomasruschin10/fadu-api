"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.TokenDto = exports.AuthUserDtoDto = exports.authUserDto = exports.authUpdateDto = exports.authRegisterDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_validator_1 = require("class-validator");
var authRegisterDto = /** @class */ (function () {
    function authRegisterDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsString)()
    ], authRegisterDto.prototype, "username");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsEmail)(),
        (0, class_validator_1.IsNotEmpty)()
    ], authRegisterDto.prototype, "email");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsString)(),
        (0, class_validator_1.IsNotEmpty)()
    ], authRegisterDto.prototype, "password");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authRegisterDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authRegisterDto.prototype, "lastname");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authRegisterDto.prototype, "phone");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authRegisterDto.prototype, "instagram");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authRegisterDto.prototype, "google_user");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authRegisterDto.prototype, "apple_user");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authRegisterDto.prototype, "web");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authRegisterDto.prototype, "uid");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authRegisterDto.prototype, "career_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authRegisterDto.prototype, "image");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authRegisterDto.prototype, "device_token");
    __decorate([
        (0, swagger_1.ApiProperty)(),
        (0, class_validator_1.IsNotEmpty)()
    ], authRegisterDto.prototype, "role_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authRegisterDto.prototype, "isConfirm");
    return authRegisterDto;
}());
exports.authRegisterDto = authRegisterDto;
var authUpdateDto = /** @class */ (function () {
    function authUpdateDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "username");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "email");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "password");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "newpassword");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "lastname");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "phone");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "instagram");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "web");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "uid");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "career_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "image");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "device_token");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUpdateDto.prototype, "isConfirm");
    return authUpdateDto;
}());
exports.authUpdateDto = authUpdateDto;
var authUserDto = /** @class */ (function () {
    function authUserDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "username");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "email");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "password");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "name");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "lastname");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "phone");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "instagram");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "web");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "uid");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "active");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "career_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "image_id");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "remember_token");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "device_token");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "updated_at");
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], authUserDto.prototype, "isConfirm");
    return authUserDto;
}());
exports.authUserDto = authUserDto;
var AuthUserDtoDto = /** @class */ (function () {
    function AuthUserDtoDto() {
    }
    return AuthUserDtoDto;
}());
exports.AuthUserDtoDto = AuthUserDtoDto;
var TokenDto = /** @class */ (function () {
    function TokenDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)()
    ], TokenDto.prototype, "token");
    return TokenDto;
}());
exports.TokenDto = TokenDto;
