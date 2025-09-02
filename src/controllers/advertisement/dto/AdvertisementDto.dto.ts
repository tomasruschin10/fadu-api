import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsDateString, IsNotEmpty, IsString } from 'class-validator';

export class advertisementCreateDto {
    @ApiProperty()
    image: Express.Multer.File

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    url: string

    @ApiProperty()
    key: string

    @ApiProperty()
    @IsNotEmpty()
    career_id: number | string

    @ApiProperty()
    @IsNotEmpty()
    partner_id: number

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
    image: Express.Multer.File

    @ApiProperty()
    url: string

    @ApiProperty()
    key: string

    @ApiProperty()
    career_id: number

    @ApiProperty()
    partner_id: number

    @ApiProperty()
    date_start: Date;

    @ApiProperty()
    date_end: Date;
} 

export class advertisementDto {
    @ApiProperty()
    @Expose()
    id: number;

    @ApiProperty()
    @Expose()
    image_id: number

    @ApiProperty()
    @Expose()
    url: string

    @ApiProperty()
    @Expose()
    title: string

    @ApiProperty()
    @Expose()
    key: string

    @ApiProperty()
    partner_id: number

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
