import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class userSubjectCreateDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    user_id: number;

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    subject_id: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    score: number;

    @ApiProperty()
    @IsOptional()
    @IsString()
    chair: string;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    requirement: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    qualityOfTeachers: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    practicalJobs: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    cost: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    finish: number;

    @ApiProperty({ required: false, description: "approved | in_progress" })
    @IsOptional()
    @IsString()
    status?: string;
}

export class userSubjectUpdateDto {
    @ApiProperty()
    @IsOptional()
    @IsNumber()
    user_id: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    subject_id: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    score: number;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    chair: string;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsNumber()
    requirement: number;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsNumber()
    qualityOfTeachers: number;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsNumber()
    practicalJobs: number;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsNumber()
    cost: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    finish: number;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    status?: string;
}

export class userSubjectDto {
    @ApiProperty()
    id: number;

    @ApiProperty()
    user_id: number;

    @ApiProperty()
    subject_id: number;

    @ApiProperty()
    score: number;

    @ApiProperty()
    @IsString()
    chair: string;

    @ApiProperty()
    @IsNumber()
    requirement: number;

    @ApiProperty()
    @IsNumber()
    qualityOfTeachers: number;

    @ApiProperty()
    @IsNumber()
    practicalJobs: number;

    @ApiProperty()
    @IsNumber()
    cost: number;

    @ApiProperty()
    finish: number;

    @ApiProperty({ required: false })
    status?: string;

    @ApiProperty()
    created_at: Date

    @ApiProperty()
    updated_at: Date
}