import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";

export class ImageResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  url: string;

  @ApiProperty()
  @Expose()
  name: number;
}