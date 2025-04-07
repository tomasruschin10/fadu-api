import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { Moment } from "moment";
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
  @Expose()
  is_deleted: boolean;

  @ApiProperty()
  @Expose()
  created_at: Moment;

  @ApiProperty()
  @Expose()
  updated_at: Moment;

  @ApiProperty()
  user: User

  @ApiProperty()
  post: Post;
}