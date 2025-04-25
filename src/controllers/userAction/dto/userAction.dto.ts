import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { ActionResponseDto } from '../../action/dto/action-response.dto';
import { userDto } from 'src/controllers/user/dto/UserDto.dto';

export class UserActionResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  // @ApiProperty()
  // @Expose()
  // user_id: number;

  // @ApiProperty()
  // @Expose()
  // action_id: number;

  @ApiProperty()
  @Expose()
  points_earned: number;

  @ApiProperty()
  @Expose()
  created_at: Date;

  @ApiProperty({ type: () => userDto })
  @Expose()
  @Type(() => userDto)
  user: userDto;

  @ApiProperty({ type: () => ActionResponseDto })
  @Expose()
  @Type(() => ActionResponseDto)
  action: ActionResponseDto;
}