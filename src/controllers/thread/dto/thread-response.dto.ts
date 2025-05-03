import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { Moment } from 'moment';
import { careerDto } from 'src/controllers/career/dto/CareerDto.dto';
import { ImageResponseDto } from 'src/controllers/image/dto/image-response.dto';
import { SimpleImage } from 'src/controllers/image/interfaces/image.interface';
import { userDto } from 'src/controllers/user/dto/UserDto.dto';

export class ThreadResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty({ required: false, nullable: true })
  @Expose()
  description: string;

  @ApiProperty({ required: false, nullable: true })
  @Expose()
  moderator_id: number | null;

  @ApiProperty()
  @Expose()
  postTotal?: number;

  @ApiProperty()
  @Expose()
  created_at: Moment;

  @ApiProperty()
  @Expose()
  updated_at: Moment;

  @ApiProperty()
  @Expose()
  is_published: boolean;

  @ApiProperty()
  @Expose()
  @Type(() => userDto)
  user?: userDto;

  @ApiProperty()
  @Expose()
  @Type(() => careerDto)
  career?: careerDto;

  @ApiProperty()
  @Expose()
  @Type(() => ImageResponseDto)
  image?: SimpleImage;
}