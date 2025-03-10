import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class RewardResponseDto {
  @ApiProperty()
  @Expose()
  id: string;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty()
  @Expose()
  description: string;

  @ApiProperty()
  @Expose()
  points_to_be_claimed: number;

  @ApiProperty()
  @Expose()
  amount: number;

  @ApiProperty()
  @Expose()
  amount_available: number;
}
