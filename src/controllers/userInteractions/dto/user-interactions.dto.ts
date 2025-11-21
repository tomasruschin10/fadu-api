import { IsNotEmpty, IsNumber, IsString, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform, Type } from 'class-transformer';
import { ResponsePromotionDto } from 'src/controllers/promotion/dto/promotion.dto';
import { noticeDto } from 'src/controllers/notice/dto/NoticeDto.dto';
import { advertisementDto } from 'src/controllers/advertisement/dto/AdvertisementDto.dto';
import { userDto } from 'src/controllers/user/dto/UserDto.dto';
import { ModalDto } from 'src/controllers/modal/dto/modal-response.dto';
import { offerCreateDto, offerDto } from 'src/controllers/offer/dto/OfferDto.dto';

export class CreateUserInteractionDto {
  @ApiProperty({ description: 'ID of the user interacting with the content' })
  @IsOptional()
  @IsNumber()
  user_id: number;

  @ApiProperty({ description: 'Type of content being interacted with', enum: ['promotion', 'news', 'advertisement', 'modal', 'offer', 'button', 'banner'] })
  @IsNotEmpty()
  @IsEnum(['promotion', 'news', 'advertisement', 'modal', 'offer', 'button', 'banner'])
  content_type: 'promotion' | 'news' | 'advertisement' | 'modal' | 'offer' | 'button' | 'banner';

  @ApiProperty({ description: 'ID of the content being interacted with' })
  @IsNotEmpty()
  @IsNumber()
  content_id: number;

  @ApiProperty({ description: 'Type of interaction', enum: ['view', 'click', 'redeem', 'view_more', 'contact', 'search'] })
  @IsNotEmpty()
  @IsEnum(['view', 'click', 'redeem', 'view_more', 'contact', 'search'])
  interaction_type: 'view' | 'click' | 'redeem' | 'view_more' | 'contact' | 'search';

  @ApiProperty({ description: 'Section name if applicable' })
  @IsOptional()
  @IsString()
  section_name?: string;
}

export class UserInteractionResponseDto {
  @ApiProperty({ description: 'Unique identifier of the interaction' })
  @Expose()
  id: number;

  @ApiProperty({ description: 'ID of the user who interacted' })
  @Expose()
  user_id: number;

  @ApiProperty({ description: "User" })
  @Expose()
  @Type(() => userDto)
  user: userDto;

  @ApiProperty({ description: 'Type of content interacted with', enum: ['promotion', 'news', 'advertisement', 'modal', 'offer', 'button', 'banner'] })
  @Expose()
  content_type: 'promotion' | 'news' | 'advertisement' | 'modal' | 'button' | 'offer' | 'banner';

  @ApiProperty({ description: 'ID of the content interacted with' })
  @Expose()
  @Transform(({ obj }) => {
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
  content_id: number;

  @ApiProperty({ description: 'Type of interaction', enum: ['view', 'click', 'redeem', 'view_more', 'contact', 'search'] })
  @Expose()
  interaction_type: 'view' | 'click' | 'redeem' | 'view_more' | 'contact' | 'search';

  @ApiProperty({ description: 'Section name if applicable' })
  @Expose()
  section_name?: string;

  @ApiProperty({ description: 'Timestamp of when the interaction occurred' })
  @Expose()
  created_at: Date;

  @ApiProperty({ description: "Promotion affected by the interaction" })
  @Expose()
  @Type(() => ResponsePromotionDto)
  promotion?: ResponsePromotionDto;

  @ApiProperty({ description: "News article affected by the interaction" })
  @Expose()
  @Type(() => noticeDto)
  notice?: noticeDto;

  @ApiProperty({ description: "Advertisement affected by the interaction" })
  @Expose()
  @Type(() => advertisementDto)
  advertisement?: advertisementDto;

  @ApiProperty({ description: 'Modal affected by the interaction' })
  @Expose()
  @Type(() => ModalDto)
  modal?: ModalDto

  @ApiProperty({ description: 'Offer affected by the interaction' })
  @Expose()
  @Type(() => offerDto)
  offer?: offerDto;
}