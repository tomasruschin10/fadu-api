import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { careerDto } from '../../career/dto/CareerDto.dto';
import { ImageResponseDto } from '../../image/dto/image-response.dto';

export class FacultyResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  title: string;

  @ApiProperty()
  @Expose()
  description: string;

  @ApiProperty({ type: () => ImageResponseDto })
  @Expose()
  @Type(() => ImageResponseDto)
  image: ImageResponseDto;

  @ApiProperty()
  @Expose()
  created_at: Date;

  @ApiProperty()
  @Expose()
  updated_at: Date;

  @ApiProperty({ type: () => [careerDto] })
  @Expose()
  @Type(() => careerDto)
  careers: careerDto[];
}