"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.UserInteractionResponseDto = exports.CreateUserInteractionDto = void 0;
var class_validator_1 = require("class-validator");
var swagger_1 = require("@nestjs/swagger");
var class_transformer_1 = require("class-transformer");
var promotion_dto_1 = require("../../promotion/dto/promotion.dto");
var NoticeDto_dto_1 = require("../../notice/dto/NoticeDto.dto");
var AdvertisementDto_dto_1 = require("../../advertisement/dto/AdvertisementDto.dto");
var UserDto_dto_1 = require("../../user/dto/UserDto.dto");
var modal_response_dto_1 = require("../../modal/dto/modal-response.dto");
var OfferDto_dto_1 = require("../../offer/dto/OfferDto.dto");
var CreateUserInteractionDto = /** @class */ (function () {
    function CreateUserInteractionDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'ID of the user interacting with the content' }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsNumber)()
    ], CreateUserInteractionDto.prototype, "user_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Type of content being interacted with', "enum": ['promotion', 'news', 'advertisement', 'modal', 'offer', 'button', 'banner'] }),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsEnum)(['promotion', 'news', 'advertisement', 'modal', 'offer', 'button', 'banner'])
    ], CreateUserInteractionDto.prototype, "content_type");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'ID of the content being interacted with' }),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsNumber)()
    ], CreateUserInteractionDto.prototype, "content_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Type of interaction', "enum": ['view', 'click', 'redeem', 'view_more', 'contact', 'search'] }),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.IsEnum)(['view', 'click', 'redeem', 'view_more', 'contact', 'search'])
    ], CreateUserInteractionDto.prototype, "interaction_type");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Section name if applicable' }),
        (0, class_validator_1.IsOptional)(),
        (0, class_validator_1.IsString)()
    ], CreateUserInteractionDto.prototype, "section_name");
    return CreateUserInteractionDto;
}());
exports.CreateUserInteractionDto = CreateUserInteractionDto;
var UserInteractionResponseDto = /** @class */ (function () {
    function UserInteractionResponseDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Unique identifier of the interaction' }),
        (0, class_transformer_1.Expose)()
    ], UserInteractionResponseDto.prototype, "id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'ID of the user who interacted' }),
        (0, class_transformer_1.Expose)()
    ], UserInteractionResponseDto.prototype, "user_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: "User" }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return UserDto_dto_1.userDto; })
    ], UserInteractionResponseDto.prototype, "user");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Type of content interacted with', "enum": ['promotion', 'news', 'advertisement', 'modal', 'offer', 'button', 'banner'] }),
        (0, class_transformer_1.Expose)()
    ], UserInteractionResponseDto.prototype, "content_type");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'ID of the content interacted with' }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Transform)(function (_a) {
            var obj = _a.obj;
            switch (obj.content_type) {
                case 'promotion':
                    return obj.promotion_id;
                case 'news':
                    return obj.news_id;
                case 'advertisement':
                    return obj.advertisement_id;
                case 'modal':
                    return obj.modal_id;
                case 'offer':
                    return obj.offer_id;
                case 'banner':
                    return obj.banner_id;
                default:
                    return null;
            }
        })
    ], UserInteractionResponseDto.prototype, "content_id");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Type of interaction', "enum": ['view', 'click', 'redeem', 'view_more', 'contact', 'search'] }),
        (0, class_transformer_1.Expose)()
    ], UserInteractionResponseDto.prototype, "interaction_type");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Section name if applicable' }),
        (0, class_transformer_1.Expose)()
    ], UserInteractionResponseDto.prototype, "section_name");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Timestamp of when the interaction occurred' }),
        (0, class_transformer_1.Expose)()
    ], UserInteractionResponseDto.prototype, "created_at");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: "Promotion affected by the interaction" }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return promotion_dto_1.ResponsePromotionDto; })
    ], UserInteractionResponseDto.prototype, "promotion");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: "News article affected by the interaction" }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return NoticeDto_dto_1.noticeDto; })
    ], UserInteractionResponseDto.prototype, "notice");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: "Advertisement affected by the interaction" }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return AdvertisementDto_dto_1.advertisementDto; })
    ], UserInteractionResponseDto.prototype, "advertisement");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Modal affected by the interaction' }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return modal_response_dto_1.ModalDto; })
    ], UserInteractionResponseDto.prototype, "modal");
    __decorate([
        (0, swagger_1.ApiProperty)({ description: 'Offer affected by the interaction' }),
        (0, class_transformer_1.Expose)(),
        (0, class_transformer_1.Type)(function () { return OfferDto_dto_1.offerDto; })
    ], UserInteractionResponseDto.prototype, "offer");
    return UserInteractionResponseDto;
}());
exports.UserInteractionResponseDto = UserInteractionResponseDto;
