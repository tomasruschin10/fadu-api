import { ApiProperty } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";
import { Moment } from "moment";
import { ImageResponseDto } from "src/controllers/image/dto/image-response.dto";
import { SimpleImage } from "src/controllers/image/interfaces/image.interface";
import { userDto } from "src/controllers/user/dto/UserDto.dto";

export class PostResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  title: string;

  @ApiProperty()
  @Expose()
  content: string;

  @ApiProperty()
  @Expose()
  is_pinned: boolean;

  @ApiProperty()
  @Expose()
  is_deleted: boolean;

  @ApiProperty()
  @Expose()
  is_published: boolean;

  @ApiProperty()
  @Expose()
  created_at: Moment;

  @ApiProperty()
  @Expose()
  updated_at: Moment;

  @ApiProperty()
  @Expose()
  last_activity_at: Moment;

  @ApiProperty()
  @Expose()
  thread_id: number;

  @ApiProperty()
  @Expose()
  user_id: number;

  @ApiProperty()
  @Expose()
  @Type(() => userDto)
  user: userDto;

  @ApiProperty()
  @Expose()
  @Type(() => ImageResponseDto)
  image?: SimpleImage;

  @ApiProperty()
  @Expose()
  commentsTotal?: number;

  @ApiProperty()
  @Expose()
  votesTotal?: number;

  @ApiProperty()
  @Expose()
  @Type(() => Number)
  userVote: number;
}
