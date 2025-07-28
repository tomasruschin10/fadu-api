import { Injectable, NotFoundException } from '@nestjs/common';
import { Faculty } from '../../models/faculty.entity';
import { FacultyResponseDto } from './dto/faculty-response.dto';
import { plainToClass } from 'class-transformer';
import { PayloadFaculty, PayloadUpdateFaculty } from './interfaces/faculty.interface';
import { FacultyRepository } from 'src/modules/database/repositories/faculty.repository';
import { ImageRepository } from 'src/modules/database/repositories/imageRepository.service';

@Injectable()
export class FacultyService {
  constructor(
    private facultyRepository: FacultyRepository,
    private readonly imageRepository: ImageRepository,
  ) {}

  async findAll(): Promise<FacultyResponseDto[]> {
    const faculties = await this.facultyRepository.findAll();
    return faculties.map(faculty => this.toDto(faculty));
  }

  async findOne(id: number): Promise<FacultyResponseDto> {
    const faculty = await this.facultyRepository.findOneById(id);
    if (!faculty) {
      throw new NotFoundException(`Faculty with ID "${id}" not found`);
    }
    return this.toDto(faculty);
  }

  async create(createFacultyDto: PayloadFaculty, image: {url:string, name:string} | null): Promise<FacultyResponseDto> {
    if (image) {
      createFacultyDto.image_id = (await this.imageRepository.create(image)).id;
    } else {
      createFacultyDto.image_id = null;
    }
    const faculty = await this.facultyRepository.create(createFacultyDto);
    return this.toDto(faculty);
  }

  async update(id: number, updateFacultyDto: PayloadUpdateFaculty,  image: {url:string, name:string} | null): Promise<FacultyResponseDto> {
    const originalFaculty = await this.facultyRepository.findOneById(id);
    if (image) {
      updateFacultyDto.image_id = (await this.imageRepository.create(image)).id;
    } else {
      updateFacultyDto.image_id = originalFaculty.image_id;
    }
    const faculty = await this.facultyRepository.update(id, updateFacultyDto);
    return this.toDto(faculty);
  }

  async remove(id: number): Promise<void> {
    await this.facultyRepository.delete(id);
  }

  private toDto(faculty: Faculty): FacultyResponseDto {
    return plainToClass(FacultyResponseDto, faculty, { excludeExtraneousValues: true });
  }
}