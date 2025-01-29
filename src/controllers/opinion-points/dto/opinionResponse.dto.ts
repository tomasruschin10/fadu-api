import { ApiProperty } from "@nestjs/swagger";

export class OpinionResponseDto {
  @ApiProperty()
  total: number;
}
