import { Expose, Transform, Type } from 'class-transformer';

import { SubjectResponseDto } from '@/controllers/subject/dto/SubjectDto.dto';
import { userDto } from '@/controllers/user/dto/UserDto.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsString, IsBoolean, IsDate, IsNumber, IsOptional } from 'class-validator';
import { OpinionTag } from 'src/models/opinionTag.entity';

export class opinionCreateDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    title: string;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    anonymous: number;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    description: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    currentSchoolYear: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    subject_id: number;

    @ApiProperty()
    @IsOptional()
    @IsArray()
    tags: [];

    @ApiProperty()
    @IsOptional()
    @IsString()
    professor: string;
}

export class opinionUpdateDto {
    @ApiProperty()
    @IsOptional()
    @IsString()
    title: string;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    anonymous: number;

    @ApiProperty()
    @IsOptional()
    @IsString()
    description: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    currentSchoolYear: string;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    subject_id: number;

    @ApiProperty()
    @IsOptional()
    @IsArray()
    tags: [];

    @ApiProperty()
    @IsOptional()
    @IsString()
    professor: string;
}



export class OpinionDto {
    @ApiProperty({ description: 'Whether the opinion is new (created in the last 7 days)' })
    @Expose()
    isNew?: boolean;
    @ApiProperty({ description: 'Unique identifier of the opinion' })
    @Expose()
    @IsNumber()
    id: number;

    @ApiProperty({ description: 'Title of the opinion' })
    @Expose()
    @IsString()
    title: string;

    @ApiProperty({ description: 'Whether the opinion is anonymous or not' })
    @Expose()
    @IsBoolean()
    @Transform(({ value }) => Boolean(value))
    anonymous: boolean;

    @ApiProperty({ description: 'Detailed description of the opinion' })
    @Expose()
    @IsString()
    description: string;

    @ApiProperty({ description: 'Current school year' })
    @Expose()
    @IsString()
    @IsOptional()
    currentSchoolYear?: string;

    @ApiProperty({ description: 'ID of the student who wrote the opinion' })
    @Expose()
    @IsNumber()
    student_id: number;

    @ApiProperty({ description: 'ID of the subject the opinion is about' })
    @Expose()
    @IsNumber()
    subject_id: number;

    @ApiProperty({ description: 'Name of the professor' })
    @Expose()
    @IsString()
    professor: string;

    @ApiProperty({ description: 'Date when the opinion was created' })
    @Expose()
    @IsDate()
    @Transform(({ value }) => new Date(value))
    created_at: Date;

    @ApiProperty({ description: 'Date when the opinion was last updated' })
    @Expose()
    @IsDate()
    @Transform(({ value }) => new Date(value))
    updated_at: Date;

    @ApiProperty()
    @Expose()
    opinionTags: OpinionTag[];

    @ApiProperty()
    @Expose()
    @Type(() => SubjectResponseDto)
    subject: SubjectResponseDto;

    @ApiProperty()
    @Expose()
    @Type(() => userDto)
    student: userDto;

    @ApiProperty()
    @Expose()
    @IsNumber()
    answersCount: number;
}