import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from 'typeorm';
import { FacultyChangeRequest } from '../../../models/faculty-change-request.entity';
import { FacultyChangeRequestStatus } from '@/controllers/faculty-change-request/enum/status.enum';
import { PayloadFacultyChangeRequest } from '@/controllers/faculty-change-request/interfaces/faculty-change-request.interface';

@Injectable()
export class FacultyChangeRequestRepository {
  constructor(
    @Inject('FACULTY_CHANGE_REQUEST_REPOSITORY')
    private facultyChangeRequestRepository: Repository<FacultyChangeRequest>,
  ) {}

  async create(
    facultyChangeRequest: PayloadFacultyChangeRequest,
  ): Promise<FacultyChangeRequest> {
    const newRequest =
      this.facultyChangeRequestRepository.create(facultyChangeRequest);
    return await this.facultyChangeRequestRepository.save(newRequest);
  }

  async findById(id: number): Promise<FacultyChangeRequest> {
    const request = await this.facultyChangeRequestRepository
      .createQueryBuilder('fcr')
      .leftJoinAndSelect('fcr.user', 'user')
      .leftJoinAndSelect('fcr.currentFaculty', 'currentFaculty')
      .leftJoinAndSelect('fcr.requestedFaculty', 'requestedFaculty')
      .where('fcr.id = :id', { id })
      .getOne();

    if (!request) {
      throw new HttpException(
        'Faculty change request not found',
        HttpStatus.NOT_FOUND,
      );
    }

    return request;
  }

  async findByUserId(userId: number): Promise<FacultyChangeRequest[]> {
    return await this.facultyChangeRequestRepository
      .createQueryBuilder('fcr')
      .leftJoinAndSelect('fcr.user', 'user')
      .leftJoinAndSelect('fcr.currentFaculty', 'currentFaculty')
      .leftJoinAndSelect('fcr.requestedFaculty', 'requestedFaculty')
      .where('fcr.user_id = :userId', { userId })
      .orderBy('fcr.created_at', 'DESC')
      .getMany();
  }

  async findByStatus(
    status: FacultyChangeRequestStatus,
  ): Promise<FacultyChangeRequest[]> {
    return await this.facultyChangeRequestRepository
      .createQueryBuilder('fcr')
      .leftJoinAndSelect('fcr.user', 'user')
      .leftJoinAndSelect('fcr.currentFaculty', 'currentFaculty')
      .leftJoinAndSelect('fcr.requestedFaculty', 'requestedFaculty')
      .where('fcr.status = :status', { status })
      .orderBy('fcr.created_at', 'DESC')
      .getMany();
  }

  async findPendingByUserId(userId: number): Promise<FacultyChangeRequest | null> {
    return await this.facultyChangeRequestRepository
      .createQueryBuilder('fcr')
      .leftJoinAndSelect('fcr.user', 'user')
      .leftJoinAndSelect('fcr.currentFaculty', 'currentFaculty')
      .leftJoinAndSelect('fcr.requestedFaculty', 'requestedFaculty')
      .where('fcr.user_id = :userId', { userId })
      .andWhere('fcr.status = :status', {
        status: FacultyChangeRequestStatus.PENDING,
      })
      .getOne();
  }

  async update(
    id: number,
    facultyChangeRequest: Partial<FacultyChangeRequest>,
  ): Promise<FacultyChangeRequest> {
    await this.facultyChangeRequestRepository.update(id, facultyChangeRequest);
    return await this.findById(id);
  }

  async delete(id: number): Promise<void> {
    const result = await this.facultyChangeRequestRepository.delete(id);

    if (result.affected === 0) {
      throw new HttpException(
        'Faculty change request not found',
        HttpStatus.NOT_FOUND,
      );
    }
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: FacultyChangeRequest[]; total: number }> {
    const [data, total] = await this.facultyChangeRequestRepository
      .createQueryBuilder('fcr')
      .leftJoinAndSelect('fcr.user', 'user')
      .leftJoinAndSelect('fcr.currentFaculty', 'currentFaculty')
      .leftJoinAndSelect('fcr.requestedFaculty', 'requestedFaculty')
      .orderBy('fcr.created_at', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { data, total };
  }

  getRepository(): Repository<FacultyChangeRequest> {
    return this.facultyChangeRequestRepository;
  }
}