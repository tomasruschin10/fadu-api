import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateFacultyChangeRequestDto {
  @ApiProperty({
    description: 'ID of the current faculty',
    example: 1,
  })
  @IsNotEmpty()
  @IsNumber()
  current_faculty_id: number;

  @ApiProperty({
    description: 'ID of the requested faculty',
    example: 2,
  })
  @IsNotEmpty()
  @IsNumber()
  requested_faculty_id: number;

  @ApiProperty({
    description: 'Reason for the faculty change request',
    example: 'I want to change to Engineering faculty',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;
}