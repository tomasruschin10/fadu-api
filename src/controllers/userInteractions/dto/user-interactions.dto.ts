import { IsNotEmpty, IsNumber, IsString, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform, Type } from 'class-transformer';
import { ResponsePromotionDto } from 'src/controllers/promotion/dto/promotion.dto';
import { noticeDto } from 'src/controllers/notice/dto/NoticeDto.dto';
import { advertisementDto } from 'src/controllers/advertisement/dto/AdvertisementDto.dto';
import { userDto } from 'src/controllers/user/dto/UserDto.dto';
import { ModalDto } from 'src/controllers/modal/dto/modal-response.dto';

export class CreateUserInteractionDto {
  @ApiProperty({ description: 'ID of the user interacting with the content' })
  @IsOptional()
  @IsNumber()
  user_id: number;

  @ApiProperty({ description: 'Type of content being interacted with', enum: ['promotion', 'news', 'advertisement', 'modal'] })
  @IsNotEmpty()
  @IsEnum(['promotion', 'news', 'advertisement', 'modal'])
  content_type: 'promotion' | 'news' | 'advertisement' | 'modal';

  @ApiProperty({ description: 'ID of the content being interacted with' })
  @IsNotEmpty()
  @IsNumber()
  content_id: number;

  @ApiProperty({ description: 'Type of interaction', enum: ['view', 'click', 'redeem'] })
  @IsNotEmpty()
  @IsEnum(['view', 'click', 'redeem'])
  interaction_type: 'view' | 'click' | 'redeem';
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

  @ApiProperty({ description: 'Type of content interacted with', enum: ['promotion', 'news', 'advertisement'] })
  @Expose()
  content_type: 'promotion' | 'news' | 'advertisement' | 'modal';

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
      default:
        return null;
    }
  })
  content_id: number;

  @ApiProperty({ description: 'Type of interaction', enum: ['view', 'click', 'redeem'] })
  @Expose()
  interaction_type: 'view' | 'click' | 'redeem';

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
}