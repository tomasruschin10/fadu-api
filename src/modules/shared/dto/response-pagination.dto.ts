import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

class MetaPaginationResponseDto {
  @ApiProperty()
  current_page: number;

  @ApiProperty()
  per_page: number;

  @ApiProperty()
  total_pages: number;

  @ApiProperty()
  total_elements: number;

  @ApiProperty()
  next_page: number;

  @ApiProperty()
  previous_page: number
}

export class PaginationResponseDto< T= any > {
    @ApiProperty()
    data: T;

    @ApiProperty()
    @Type(() => MetaPaginationResponseDto)
    meta: MetaPaginationResponseDto;
}
