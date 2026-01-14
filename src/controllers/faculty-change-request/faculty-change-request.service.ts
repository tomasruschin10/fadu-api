import { Injectable, HttpException, HttpStatus, Inject } from '@nestjs/common';
import { WinstonLogger } from '@payk/nestjs-winston';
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
  private readonly logger = new WinstonLogger(FacultyChangeRequestService.name);

  constructor(
    private readonly facultyChangeRequestRepository: FacultyChangeRequestRepository,
    private readonly userRepository: UserRepository,
    private readonly facultyRepository: FacultyRepository,
  ) {}

  private logInfo(method: string, message: string, data?: any): void {
    const timestamp = new Date().toISOString();
    const dataInfo = data ? JSON.stringify(data, null, 2) : 'No additional data';

    const logMessage = `
[INFO] ${timestamp} - ${FacultyChangeRequestService.name}.${method}
Message: ${message}
Data: ${dataInfo}
----------------------------------------`;

    this.logger.log(logMessage);
  }

  private logError(method: string, message: string, error: any, context?: any): void {
    const timestamp = new Date().toISOString();
    const errorMessage = error instanceof Error ? error.stack : JSON.stringify(error);
    const contextInfo = context ? JSON.stringify(context, null, 2) : 'No additional context';

    const logMessage = `
[ERROR] ${timestamp} - ${FacultyChangeRequestService.name}.${method}
Message: ${message}
Error: ${errorMessage}
Context: ${contextInfo}
----------------------------------------`;

    this.logger.error(logMessage);
  }

  async create(
    userId: number,
    createFacultyChangeRequestDto: CreateFacultyChangeRequestDto,
  ): Promise<FacultyChangeRequestResponseDto> {
    const method = 'create';
    this.logInfo(method, 'Starting faculty change request creation', {
      userId,
      dto: createFacultyChangeRequestDto,
    });

    try {
      const user = await this.userRepository.findById(userId);
      if (!user) {
        this.logError(method, 'User not found', new Error('User lookup failed'), { userId });
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }
      this.logInfo(method, 'User found', { userId, userEmail: user.email });

      const currentFaculty = await this.facultyRepository.findOneById(
        createFacultyChangeRequestDto.current_faculty_id,
      );
      if (!currentFaculty) {
        this.logError(method, 'Current faculty not found', new Error('Faculty lookup failed'), {
          facultyId: createFacultyChangeRequestDto.current_faculty_id,
        });
        throw new HttpException(
          'Current faculty not found',
          HttpStatus.NOT_FOUND,
        );
      }
      this.logInfo(method, 'Current faculty found', {
        facultyId: currentFaculty.id,
        facultyName: currentFaculty.title,
      });

      const requestedFaculty = await this.facultyRepository.findOneById(
        createFacultyChangeRequestDto.requested_faculty_id,
      );
      if (!requestedFaculty) {
        this.logError(method, 'Requested faculty not found', new Error('Faculty lookup failed'), {
          facultyId: createFacultyChangeRequestDto.requested_faculty_id,
        });
        throw new HttpException(
          'Requested faculty not found',
          HttpStatus.NOT_FOUND,
        );
      }
      this.logInfo(method, 'Requested faculty found', {
        facultyId: requestedFaculty.id,
        facultyName: requestedFaculty.title,
      });

      if (
        createFacultyChangeRequestDto.current_faculty_id ===
        createFacultyChangeRequestDto.requested_faculty_id
      ) {
        this.logError(method, 'Same faculty validation failed', new Error('Same faculty'), {
          currentFacultyId: createFacultyChangeRequestDto.current_faculty_id,
          requestedFacultyId: createFacultyChangeRequestDto.requested_faculty_id,
        });
        throw new HttpException(
          'Current and requested faculties cannot be the same',
          HttpStatus.BAD_REQUEST,
        );
      }

      const existingPendingRequest =
        await this.facultyChangeRequestRepository.findPendingByUserId(userId);
      if (existingPendingRequest) {
        this.logError(method, 'Pending request already exists', new Error('Duplicate pending request'), {
          userId,
          existingRequestId: existingPendingRequest.id,
        });
        throw new HttpException(
          'User already has a pending faculty change request',
          HttpStatus.CONFLICT,
        );
      }
      this.logInfo(method, 'No pending requests found for user', { userId });

      const payload: PayloadFacultyChangeRequest = {
        user_id: userId,
        current_faculty_id: createFacultyChangeRequestDto.current_faculty_id,
        requested_faculty_id: createFacultyChangeRequestDto.requested_faculty_id,
        reason: createFacultyChangeRequestDto.reason,
        status: FacultyChangeRequestStatus.PENDING,
      };

      this.logInfo(method, 'Payload prepared for database insertion', {
        payload,
        payloadKeys: Object.keys(payload),
        payloadValues: Object.values(payload),
      });

      const facultyChangeRequest =
        await this.facultyChangeRequestRepository.create(payload);

      this.logInfo(method, 'Faculty change request created successfully', {
        requestId: facultyChangeRequest.id,
        userId: facultyChangeRequest.user.id,
        currentFacultyId: facultyChangeRequest.currentFaculty,
        requestedFacultyId: facultyChangeRequest.requestedFaculty,
        status: facultyChangeRequest.status,
      });

      const responseDto = this.toResponseDto(facultyChangeRequest);
      this.logInfo(method, 'Response DTO created', { responseDto });

      return responseDto;
    } catch (error) {
      this.logError(method, 'Error creating faculty change request', error, {
        userId,
        dto: createFacultyChangeRequestDto,
      });
      throw error;
    }
  }

  // ... resto de métodos sin cambios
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
    return plainToClass(FacultyChangeRequestResponseDto, facultyChangeRequest, {
      excludeExtraneousValues: true,
    });
  }
}