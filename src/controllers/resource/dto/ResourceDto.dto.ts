import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class resourceCreateDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    user_id: number;

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    subject_id: number;

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    resource_category_id: number;

    @ApiProperty()
    @IsOptional()
    image: Express.Multer.File

    @ApiProperty()
    @IsOptional()
    @IsString()
    url?: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    html?: string;
}

export class resourceUpdateDto {
    @ApiProperty()
    @IsOptional()
    @IsString()
    name?: string;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    user_id: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    subject_id?: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    resource_category_id?: number;

    @ApiProperty()
    @IsOptional()
    image: Express.Multer.File

    @ApiProperty()
    @IsOptional()
    @IsBoolean()
    active?: boolean

    @ApiProperty()
    @IsOptional()
    @IsString()
    url?: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    html?: string;
}

export class resourceDto {
    @ApiProperty()
    id: number;

    @ApiProperty()
    name: string

    @ApiProperty()
    user_id: number;

    @ApiProperty()
    subject_id: number;

    @ApiProperty()
    resource_category_id: number;

    @ApiProperty()
    image_id: number

    @ApiProperty()
    url: string;

    @ApiProperty()
    html: string;
  
    @ApiProperty()
    created_at: Date

    @ApiProperty()
    updated_at: Date
}