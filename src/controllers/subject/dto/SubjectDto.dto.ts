import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsBoolean, IsArray, ValidateNested } from 'class-validator';
import { Type, Expose } from 'class-transformer';
import { Moment } from 'moment';
import { SubjectCategory } from 'src/models/subjectCategory.entity';
import { UserSubject } from 'src/models/userSubject.entity';
import { SubjectParent } from 'src/models/subjectParent.entity';
import { Faculty } from 'src/models/faculty.entity';

export class SubjectParentPartialDto {

  @ApiProperty({ description: 'The ID of the parent subject' })
  @IsNumber()
  subject_parent_id: number;

  @ApiProperty({ description: 'The IDs of correlatives subjects' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => Number)
  orCorrelative: number[];
}

export class CreateSubjectDto {
  @ApiProperty({ description: 'The name of the subject' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'The ID of the subject category' })
  @IsNumber()
  subject_category_id: number;

  @ApiProperty({ description: 'The ID of the faculty' })
  @IsNumber()
  faculty_id: number;

  @ApiProperty({ 
    description: 'The chairs of the subject', 
    required: false, 
    type: [String] 
  })
  @IsArray()
  @IsString({ each: true })
  chairs: string[];

  @ApiProperty({ description: 'Additional information about the subject'})
  @IsString()
  info: string;

  @ApiProperty({ description: 'The label of the subject' })
  @IsString()
  label: string;

  @ApiProperty({ description: 'Whether the subject is selective', required: false })
  @IsBoolean()
  selective: boolean;

  @ApiProperty({ description: 'The URL related to the subject'})
  @IsString()
  url: string;

  @ApiProperty({ 
    description: 'The selective subjects', 
    type: [String] 
  })
  @IsArray()
  @IsString({ each: true })
  selectiveSubjects: string[];

  @ApiProperty({ description: 'Credit points of the subject', required: false })
  @IsOptional()
  @IsNumber()
  points?: number;

  @ApiProperty({ description: 'Department the subject belongs to', required: false })
  @IsOptional()
  @IsString()
  department?: string;

  @ApiProperty({ description: 'The parent subjects', required: false, type: [SubjectParentPartialDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SubjectParentPartialDto)
  subjectParent?: SubjectParentPartialDto[];
}

export class UpdateSubjectDto {
  @ApiProperty({ description: 'The name of the subject', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ description: 'The ID of the subject category', required: false })
  @IsOptional()
  @IsNumber()
  subject_category_id?: number;

  @ApiProperty({ description: 'The ID of the faculty', required: false })
  @IsOptional()
  @IsNumber()
  faculty_id?: number;

  @ApiProperty({ description: 'The chairs of the subject', required: false })
  @IsOptional()
  @IsString()
  chairs?: string;

  @ApiProperty({ description: 'Additional information about the subject', required: false })
  @IsOptional()
  @IsString()
  info?: string;

  @ApiProperty({ description: 'The label of the subject', required: false })
  @IsOptional()
  @IsString()
  label?: string;

  @ApiProperty({ description: 'Whether the subject is selective', required: false })
  @IsOptional()
  @IsBoolean()
  selective?: boolean;

  @ApiProperty({ description: 'The URL related to the subject', required: false })
  @IsOptional()
  @IsString()
  url?: string;

  @ApiProperty({ description: 'The selective subjects', required: false })
  @IsOptional()
  @IsString()
  selectiveSubjects?: string;

  @ApiProperty({ description: 'Credit points of the subject', required: false })
  @IsOptional()
  @IsNumber()
  points?: number;

  @ApiProperty({ description: 'Department the subject belongs to', required: false })
  @IsOptional()
  @IsString()
  department?: string;

  @ApiProperty({ description: 'The parent subjects', required: false, type: [SubjectParentPartialDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SubjectParentPartialDto)
  subjectParent?: SubjectParentPartialDto[];
}

export class CreateSubjectsPayloadDto {
  @ApiProperty({ 
    description: 'Array of subjects to create', 
    type: [CreateSubjectDto],
    isArray: true
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSubjectDto)
  data: CreateSubjectDto[];
}

export class SubjectResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty({ required: false })
  @Expose()
  label?: string;

  @ApiProperty({ required: false })
  @Expose()
  info?: string;

  @ApiProperty({ required: false })
  @Expose()
  prefix?: string;

  @ApiProperty({ required: false })
  @Expose()
  selective?: boolean;

  @ApiProperty({ type: [String], required: false })
  @Expose()
  selectiveSubjects?: string[];

  @ApiProperty({ type: [String], required: false })
  @Expose()
  chairs?: string[];

  @ApiProperty({ required: false })
  @Expose()
  conditions?: any;

  @ApiProperty({ required: false })
  @Expose()
  points?: number;

  @ApiProperty({ required: false })
  @Expose()
  department?: string;

  @ApiProperty({ required: false })
  @Expose()
  url?: string;

  @ApiProperty()
  @Expose()
  subject_category_id: number;

  @ApiProperty({ required: false })
  @Expose()
  faculty_id?: number;

  @ApiProperty()
  @Expose()
  created_at: Moment;

  @ApiProperty({ required: false })
  @Expose()
  updated_at?: Moment;

  @ApiProperty({ type: () => SubjectCategory })
  @Expose()
  subjectCategory: SubjectCategory;

  @ApiProperty({ type: () => [UserSubject] })
  @Expose()
  userSubject: UserSubject[];

  @ApiProperty({ type: () => [SubjectParent] })
  @Expose()
  subjectParent: SubjectParent[];

  @ApiProperty({ type: () => Faculty })
  @Expose()
  faculty: Faculty;

  @ApiProperty({ required: false })
  @Expose()
  ai_summary?: string;

  @ApiProperty({ required: false })
  @Expose()
  ai_summary_updated_at?: Date;
}