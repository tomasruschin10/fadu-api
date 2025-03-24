import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { RewardResponseDto } from 'src/controllers/rewards/dto/reward-response.dto';

class UserRewardRequestResponseDto {
  @ApiProperty()
  @Expose()
  id: string;

  @ApiProperty()
  @Expose()
  username: string;

  @ApiProperty()
  @Expose()
  email: string;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty()
  @Expose()
  lastname: string;
}

export class RewardRequestResponseDto {
  @ApiProperty()
  @Expose()
  id: string;

  @ApiProperty()
  @Expose()
  status: string;

  @ApiProperty()
  @Expose()
  created_at: string;

  @ApiProperty()
  @Expose()
  updated_at: string;

  @ApiProperty()
  @Type(() => UserRewardRequestResponseDto)
  @Expose()
  user: UserRewardRequestResponseDto;

  @ApiProperty()
  @Type(() => RewardResponseDto)
  @Expose()
  reward: RewardResponseDto;
}


