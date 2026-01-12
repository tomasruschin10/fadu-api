import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { FacultyChangeRequestStatus } from '../enum/status.enum';

export class UpdateFacultyChangeRequestDto {
  @ApiProperty({
    description: 'Status of the faculty change request',
    enum: FacultyChangeRequestStatus,
    required: false,
  })
  @IsOptional()
  @IsEnum(FacultyChangeRequestStatus)
  status?: FacultyChangeRequestStatus;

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