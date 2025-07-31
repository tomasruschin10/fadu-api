import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateSubjectCategoryDto {
    @ApiProperty({ description: 'The name of the subject category' })
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty({ description: 'The ID of the career associated with this category' })
    @IsNotEmpty()
    @IsNumber()
    career_id: number;

    @ApiProperty({ description: 'The ID of the faculty associated with this category' })
    @IsNotEmpty()
    @IsNumber()
    faculty_id: number;

    @ApiProperty({ description: 'The description of the subject category' })
    @IsString()
    description?: string;

    @ApiProperty({ description: 'The year of the subject category' })
    @IsNumber()
    year?: number;
}

export class subjectCategoryUpdateDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    name: string

    @ApiProperty()
    career_id: number;

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    faculty_id: number;

} 

export class subjectCategoryDto {
    @ApiProperty()
    id: number; 

    @ApiProperty()
    name: string;  
    
    @ApiProperty()
    career_id: number;
  
    @ApiProperty()
    created_at: Date

    @ApiProperty()
    updated_at: Date
}