import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class noticeCreateDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    name: string

    @ApiProperty()
    @IsOptional()
    image: Express.Multer.File

    @ApiProperty()
    @IsNotEmpty()
    @IsDateString()
    date_start: Date;

    @ApiProperty()
    @IsNotEmpty()
    @IsDateString()
    date_end: Date;
}

export class noticeUpdateDto {
    @ApiProperty()
    @IsOptional()
    @IsString()
    name: string

    @ApiProperty()
    @IsOptional()
    image: Express.Multer.File

    @ApiProperty()
    @IsOptional()
    @IsDateString()
    date_start: Date;

    @ApiProperty()
    @IsOptional()
    @IsDateString()
    date_end: Date;
}

export class noticeDto {
    @ApiProperty()
    @Expose()
    id: number;

    @ApiProperty()
    @Expose()
    name: string
    
    @ApiProperty()
    image: Express.Multer.File

    @ApiProperty()
    @Expose()
    date_start: Date;

    @ApiProperty()
    @Expose()
    date_end: Date; 
  
    @ApiProperty()
    @Expose()
    created_at: Date

    @ApiProperty()
    updated_at: Date
}