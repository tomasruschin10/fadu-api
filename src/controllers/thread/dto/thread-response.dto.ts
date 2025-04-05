import { ApiProperty } from '@nestjs/swagger';
import { Moment } from 'moment';

export class ThreadResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty({ required: false, nullable: true })
  description: string;

  @ApiProperty({ required: false, nullable: true })
  moderator_id: number | null;
}