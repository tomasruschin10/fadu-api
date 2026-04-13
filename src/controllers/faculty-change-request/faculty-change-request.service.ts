import { Injectable, HttpException, HttpStatus, Inject } from '@nestjs/common';
import { FacultyChangeRequestRepository } from '@/modules/database/repositories/facultyChangeRequest.repository';
import { UserRepository } from '@/modules/database/repositories/userRepository.service';
import { FacultyRepository } from '@/modules/database/repositories/faculty.repository';
import { CreateFacultyChangeRequestDto } from './dto/create-faculty-change-request.dto';
import { UpdateFacultyChangeRequestDto } from './dto/update-faculty-change-request.dto';
import { FacultyChangeRequestResponseDto } from './dto/faculty-change-request-response.dto';
import { FacultyChangeRequest } from '@/models/faculty-change-request.entity';
import { FacultyChangeRequestStatus } from './enum/status.enum';
import { PayloadFacultyChangeRequest } from './interfaces/faculty-change-request.interface';
import { plainToClass } from 'class-transformer';

@Injectable()
export class FacultyChangeRequestService {
  constructor(
    private readonly facultyChangeRequestRepository: FacultyChangeRequestRepository,
    private readonly userRepository: UserRepository,
    private readonly facultyRepository: FacultyRepository,
  ) {}

  async create(
    userId: number,
    createFacultyChangeRequestDto: CreateFacultyChangeRequestDto,
  ): Promise<FacultyChangeRequestResponseDto> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    const currentFaculty = await this.facultyRepository.findOneById(
      createFacultyChangeRequestDto.current_faculty_id,
    );
    if (!currentFaculty) {
      throw new HttpException(
        'Current faculty not found',
        HttpStatus.NOT_FOUND,
      );
    }

    const requestedFaculty = await this.facultyRepository.findOneById(
      createFacultyChangeRequestDto.requested_faculty_id,
    );
    if (!requestedFaculty) {
      throw new HttpException(
        'Requested faculty not found',
        HttpStatus.NOT_FOUND,
      );
    }

    if (
      createFacultyChangeRequestDto.current_faculty_id ===
      createFacultyChangeRequestDto.requested_faculty_id
    ) {
      throw new HttpException(
        'Current and requested faculties cannot be the same',
        HttpStatus.BAD_REQUEST,
      );
    }

    const existingPendingRequest =
      await this.facultyChangeRequestRepository.findPendingByUserId(userId);
    if (existingPendingRequest) {
      throw new HttpException(
        'User already has a pending faculty change request',
        HttpStatus.CONFLICT,
      );
    }

    const payload: PayloadFacultyChangeRequest = {
      user_id: userId,
      current_faculty_id: createFacultyChangeRequestDto.current_faculty_id,
      requested_faculty_id: createFacultyChangeRequestDto.requested_faculty_id,
      reason: createFacultyChangeRequestDto.reason,
      status: FacultyChangeRequestStatus.PENDING,
    };

    const facultyChangeRequest =
      await this.facultyChangeRequestRepository.create(payload);
    return this.toResponseDto(facultyChangeRequest);
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: FacultyChangeRequestResponseDto[];
    total: number;
    page: number;
    limit: number;
  }> {
    const { data, total } =
      await this.facultyChangeRequestRepository.findAll(page, limit);

    return {
      data: data.map((request) => this.toResponseDto(request)),
      total,
      page,
      limit,
    };
  }

  async findById(id: number): Promise<FacultyChangeRequestResponseDto> {
    const facultyChangeRequest =
      await this.facultyChangeRequestRepository.findById(id);
    return this.toResponseDto(facultyChangeRequest);
  }

  async findByUserId(userId: number): Promise<FacultyChangeRequestResponseDto[]> {
    const requests =
      await this.facultyChangeRequestRepository.findByUserId(userId);
    return requests.map((request) => this.toResponseDto(request));
  }

  async findByStatus(
    status: FacultyChangeRequestStatus,
  ): Promise<FacultyChangeRequestResponseDto[]> {
    const requests =
      await this.facultyChangeRequestRepository.findByStatus(status);
    return requests.map((request) => this.toResponseDto(request));
  }

  async update(
    id: number,
    updateFacultyChangeRequestDto: UpdateFacultyChangeRequestDto,
  ): Promise<FacultyChangeRequestResponseDto> {
    const existingRequest =
      await this.facultyChangeRequestRepository.findById(id);

    if (
      existingRequest.status !== FacultyChangeRequestStatus.PENDING &&
      updateFacultyChangeRequestDto.status
    ) {
      throw new HttpException(
        'Cannot update status of a non-pending request',
        HttpStatus.BAD_REQUEST,
      );
    }

    const payload: Partial<FacultyChangeRequest> = {};

    if (updateFacultyChangeRequestDto.status) {
      payload.status = updateFacultyChangeRequestDto.status;
    }

    if (updateFacultyChangeRequestDto.reason !== undefined) {
      payload.reason = updateFacultyChangeRequestDto.reason;
    }

    const updatedRequest =
      await this.facultyChangeRequestRepository.update(id, payload);
    return this.toResponseDto(updatedRequest);
  }

  async delete(id: number): Promise<void> {
    await this.facultyChangeRequestRepository.delete(id);
  }

  async approve(id: number): Promise<FacultyChangeRequestResponseDto> {
    const request = await this.facultyChangeRequestRepository.findById(id);

    if (request.status !== FacultyChangeRequestStatus.PENDING) {
      throw new HttpException(
        'Only pending requests can be approved',
        HttpStatus.BAD_REQUEST,
      );
    }

const updatedRequest = await this.facultyChangeRequestRepository.update(
  id,
  { status: FacultyChangeRequestStatus.APPROVED },
);

// Actualizar la facultad del usuario
await this.userRepository.update(request.user_id, {
  faculty_id: request.requested_faculty_id
});

return this.toResponseDto(updatedRequest);
  }

  async reject(
    id: number,
    reason?: string,
  ): Promise<FacultyChangeRequestResponseDto> {
    const request = await this.facultyChangeRequestRepository.findById(id);

    if (request.status !== FacultyChangeRequestStatus.PENDING) {
      throw new HttpException(
        'Only pending requests can be rejected',
        HttpStatus.BAD_REQUEST,
      );
    }

    const updatedRequest = await this.facultyChangeRequestRepository.update(
      id,
      {
        status: FacultyChangeRequestStatus.REJECTED,
        reason: reason || request.reason,
      },
    );

    return this.toResponseDto(updatedRequest);
  }

  async cancel(id: number): Promise<FacultyChangeRequestResponseDto> {
    const request = await this.facultyChangeRequestRepository.findById(id);

    if (request.status !== FacultyChangeRequestStatus.PENDING) {
      throw new HttpException(
        'Only pending requests can be cancelled',
        HttpStatus.BAD_REQUEST,
      );
    }

    const updatedRequest = await this.facultyChangeRequestRepository.update(
      id,
      { status: FacultyChangeRequestStatus.CANCELLED },
    );

    return this.toResponseDto(updatedRequest);
  }

  private toResponseDto(
    facultyChangeRequest: FacultyChangeRequest,
  ): FacultyChangeRequestResponseDto {
    return plainToClass(FacultyChangeRequestResponseDto, facultyChangeRequest, { excludeExtraneousValues: true  });
  }
}