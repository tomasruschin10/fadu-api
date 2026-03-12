import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class offerCreateDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty()
  point: number;

  @ApiProperty()
  @IsNotEmpty()
  offer_category_id: number;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  career_id?: number | null;

  @ApiProperty({ required: false, nullable: true })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  faculty_id?: number | null;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty()
  url: string;

  @ApiProperty()
  images: Express.Multer.File[];

  @ApiProperty()
  approved: boolean;

  @ApiProperty()
  name?: string;

  @ApiProperty()
  company?: string;

  @ApiProperty()
  phone?: string;

  @ApiProperty()
  start_date?: string;

  @ApiProperty()
  end_date?: string;

  @ApiProperty()
  order?: number;
}

export class offerUpdateDto {
  @ApiProperty()
  title: string;

  @ApiProperty()
  point: number;

  @ApiProperty()
  offer_category_id: number;

  @ApiProperty()
  career_id: number;

  @ApiProperty()
  description: string;

  @ApiProperty()
  url: string;

  @ApiProperty()
  images: Express.Multer.File[];

  @ApiProperty()
  name?: string;
  @ApiProperty()
  company?: string;
  @ApiProperty()
  phone?: string;
}

export class offerDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  title: string;

  @ApiProperty()
  @Expose()
  point: number;

  @ApiProperty()
  offer_category_id: number;

  @ApiProperty()
  partner_id: number;

  @ApiProperty()
  @Expose()
  career_id: number;

  @ApiProperty()
  @Expose()
  description: string;

  @ApiProperty()
  @Expose()
  url: string;

  @ApiProperty()
  image_id: number;

  @ApiProperty()
  @Expose()
  created_at: Date;

  @ApiProperty()
  @Expose()
  updated_at: Date;

  @ApiProperty()
  name?: string;
  @ApiProperty()
  company?: string;
  @ApiProperty()
  phone?: string;
}
