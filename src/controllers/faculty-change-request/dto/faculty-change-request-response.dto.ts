import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { FacultyChangeRequestStatus } from '../enum/status.enum';
import { userDto } from '@/controllers/user/dto/UserDto.dto';
import { FacultyResponseDto } from '@/controllers/faculty/dto/faculty-response.dto';

export class FacultyChangeRequestResponseDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({
    enum: FacultyChangeRequestStatus,
    example: FacultyChangeRequestStatus.PENDING,
  })
  @Expose()
  status: FacultyChangeRequestStatus;

  @ApiProperty({ type: userDto })
  @Expose()
  @Type(() => userDto)
  user: userDto;

  @ApiProperty({ type: FacultyResponseDto })
  @Expose()
  @Type(() => FacultyResponseDto)
  currentFaculty: FacultyResponseDto;

  @ApiProperty({ type: FacultyResponseDto })
  @Expose()
  @Type(() => FacultyResponseDto)
  requestedFaculty: FacultyResponseDto;

  @ApiProperty({ example: 'I want to change to Engineering faculty' })
  @Expose()
  reason: string | null;

  @ApiProperty({ example: '2024-01-15T10:30:00Z' })
  @Expose()
  created_at: string;

  @ApiProperty({ example: '2024-01-15T10:30:00Z' })
  @Expose()
  updated_at: string | null;
}