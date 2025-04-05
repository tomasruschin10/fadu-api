import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { Moment } from "moment";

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

}
