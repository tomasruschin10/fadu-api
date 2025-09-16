import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { BannerLocation } from '@/controllers/paidBanner/paidBanner.enum';
import { ImageResponseDto } from 'src/controllers/image/dto/image-response.dto';
import { careerDto } from 'src/controllers/career/dto/CareerDto.dto';
import { FacultyResponseDto } from '@/controllers/faculty/dto/faculty-response.dto';

export class PaidBannerResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  title: string;

  @ApiProperty()
  @Expose()
  url: string;

  @ApiProperty({ enum: BannerLocation, enumName: 'BannerLocation' })
  @Expose()
  location: BannerLocation;

  @ApiProperty()
  @Expose()
  date_start: Date;

  @ApiProperty()
  @Expose()
  date_end: Date;

  @ApiProperty()
  @Expose()
  order: number;

  @ApiProperty({ required: false, nullable: true })
  @Expose()
  faculty_id: number | null;

  @ApiProperty({ required: false, nullable: true })
  @Expose()
  career_id: number | null;

  @ApiProperty()
  @Expose()
  created_at: Date;

  @ApiProperty()
  @Expose()
  updated_at: Date;

  // Relations
  @ApiProperty({ type: () => ImageResponseDto })
  @Type(() => ImageResponseDto)
  @Expose()
  image: ImageResponseDto;

  @ApiProperty({ type: () => FacultyResponseDto, required: false })
  @Type(() => FacultyResponseDto)
  @Expose()
  faculty?: FacultyResponseDto;

  @ApiProperty({ type: () => careerDto, required: false })
  @Type(() => careerDto)
  @Expose()
  career?: careerDto;
}