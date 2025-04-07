import { ApiProperty } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";
import { Moment } from "moment";
import { userDto } from "src/controllers/user/dto/UserDto.dto";
import { PostResponseDto } from "src/controllers/post/dto/post-response.dto";

export class VoteResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  vote_type: number;

  @ApiProperty()
  @Expose()
  created_at: Moment;

  @ApiProperty()
  @Expose()
  @Type(() => userDto)
  user: userDto;

  @ApiProperty()
  @Expose()
  @Type(() => PostResponseDto)
  post: PostResponseDto;
}