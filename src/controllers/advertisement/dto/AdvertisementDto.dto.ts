import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Expose, Type } from "class-transformer";
import {
  IsDateString,
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
} from "class-validator";

class SimpleImage {
  @ApiProperty()
  id: number;

  @ApiProperty()
  url: string;

  @ApiProperty()
  name: string;
}

export class advertisementCreateDto {
  @ApiProperty()
  image: Express.Multer.File;

  @ApiPropertyOptional()
  @IsOptional()
  story_image?: Express.Multer.File;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  url: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  key: string;

  @ApiPropertyOptional()
  @IsOptional()
  career_id?: number | string;

  @ApiProperty()
  @IsNotEmpty()
  partner_id: number;

  @ApiProperty()
  @IsDateString()
  @IsNotEmpty()
  date_start: Date;

  @ApiProperty()
  @IsDateString()
  @IsNotEmpty()
  date_end: Date;
}

export class advertisementUpdateDto {
  @ApiProperty()
  @IsOptional()
  image: Express.Multer.File;

  @ApiPropertyOptional()
  @IsOptional()
  story_image?: Express.Multer.File;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  story_image_id?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  url: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  key: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  career_id: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  partner_id: number;

  @ApiProperty()
  @IsOptional()
  @IsDateString()
  date_start: Date;

  @ApiProperty()
  @IsOptional()
  @IsDateString()
  date_end: Date;
}

export class advertisementDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  image_id: number;

  @ApiPropertyOptional()
  @Expose()
  story_image_id: number;

  @ApiProperty()
  @Expose()
  url: string;

  @ApiProperty()
  @Expose()
  title: string;

  @ApiProperty()
  @Expose()
  key: string;

  @ApiProperty()
  partner_id: number;

  @ApiProperty()
  @Expose()
  date_start: Date;

  @ApiProperty()
  @Expose()
  date_end: Date;

  @ApiProperty()
  @Expose()
  created_at: Date;

  @ApiProperty()
  updated_at: Date;

  @ApiPropertyOptional()
  @Expose()
  @Type(() => SimpleImage)
  story_image?: SimpleImage;
}
