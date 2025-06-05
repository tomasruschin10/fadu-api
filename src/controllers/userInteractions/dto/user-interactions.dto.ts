import { IsNotEmpty, IsNumber, IsString, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';

export class CreateUserInteractionDto {
  @ApiProperty({ description: 'ID of the user interacting with the content' })
  @IsOptional()
  @IsNumber()
  user_id: number;

  @ApiProperty({ description: 'Type of content being interacted with', enum: ['promotion', 'news', 'advertisement'] })
  @IsNotEmpty()
  @IsEnum(['promotion', 'news', 'advertisement'])
  content_type: 'promotion' | 'news' | 'advertisement';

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

  @ApiProperty({ description: 'Type of content interacted with', enum: ['promotion', 'news', 'advertisement'] })
  @Expose()
  content_type: 'promotion' | 'news' | 'advertisement';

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
}