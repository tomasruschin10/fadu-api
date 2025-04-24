import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { ActionTypeEnum } from '../ActionType.enum';

export class ActionTypeResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty({ enum: ActionTypeEnum })
  @Expose()
  type: ActionTypeEnum;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty()
  @Expose()
  description: string;

  @ApiProperty()
  @Expose()
  points: number;

  @ApiProperty()
  @Expose()
  is_active: boolean;
}