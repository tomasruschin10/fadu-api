import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { RewardsRequestStatus } from '../enum/status.enum';

export class rewardRequestCreateDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  reward_id: number;
}

export class createDto {
  reward_id: number;
  user_id: number;
}


export class rewardRequestUpdateDto {
  @ApiProperty({ enum: RewardsRequestStatus })
  @IsNotEmpty()
  @IsEnum(RewardsRequestStatus)
  status: string;
}
