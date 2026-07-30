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
  @IsOptional()
  @IsNumber()
  point: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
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
  @IsOptional()
  @IsString()
  description: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  url: string;

  @ApiProperty()
  @IsOptional()
  images: Express.Multer.File[];

  @ApiProperty()
  @IsOptional()
  approved: boolean;

  @ApiProperty()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  company?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  start_date?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  end_date?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  order?: number;
}

export class offerUpdateDto {
  @ApiProperty()
  @IsOptional()
  @IsString()
  title: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  point: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  offer_category_id: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  career_id: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  description: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  url: string;

  @ApiProperty()
  @IsOptional()
  images: Express.Multer.File[];

  @ApiProperty()
  @IsOptional()
  @IsString()
  name?: string;
  @ApiProperty()
  @IsOptional()
  @IsString()
  company?: string;
  @ApiProperty()
  @IsOptional()
  @IsString()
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
