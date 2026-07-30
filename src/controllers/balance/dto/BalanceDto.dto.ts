import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class balanceCreateDto {
    @ApiProperty()
    @IsOptional()
    @IsString()
    description: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    amount: number

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    offer_id: number
}

export class balanceUpdateDto {
    @ApiProperty()
    @IsOptional()
    @IsString()
    description: string;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    amount: number

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    offer_id: number
}

export class balanceDto {
    @ApiProperty()
    id: number;

    @ApiProperty()
    description: string;

    @ApiProperty()
    amount: number

    @ApiProperty()
    offer_id: number
  
    @ApiProperty()
    created_at: Date

    @ApiProperty()
    updated_at: Date
}