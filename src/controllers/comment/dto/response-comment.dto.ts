import { ApiProperty } from "@nestjs/swagger";
import { Exclude, Expose, Type } from "class-transformer";
import { Moment } from "moment";
import { userDto } from "src/controllers/user/dto/UserDto.dto";
import { Post } from "src/models/post.entity";
import { User } from "src/models/user.entity";

export class CommentResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  content: string;

  @ApiProperty()
  @Exclude()
  is_deleted: boolean;

  @ApiProperty()
  @Expose()
  created_at: Moment;

  @ApiProperty()
  @Expose()
  updated_at: Moment;

  @ApiProperty()
  @Expose()
  @Type(() => userDto)
  user: User

  @ApiProperty()
  post: Post;
}