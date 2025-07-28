import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Faculty } from 'src/models/faculty.entity';
import { PayloadFaculty, PayloadUpdateFaculty } from 'src/controllers/faculty/interfaces/faculty.interface';

@Injectable()
export class FacultyRepository {
  constructor(
    @Inject('FACULTY_REPOSITORY')
    private facultyRepository: Repository<Faculty>,
  ) {}

  async findOneById(id: number): Promise<Faculty> {
    return await this.facultyRepository.findOne(id, { relations: ['image'] });
  }
  async findAll(): Promise<Faculty[]> {
    return await this.facultyRepository.find({ relations: ['image'] });
  }
  async create(faculty: PayloadFaculty): Promise<Faculty> {
    return await this.facultyRepository.save(faculty);
  }
  async update(id: number, facultyData: PayloadUpdateFaculty): Promise<Faculty> {
    const faculty = await this.facultyRepository.preload({
      id: id,
      ...facultyData,
    });
    if (!faculty) {
      throw new NotFoundException(`Faculty with ID "${id}" not found`);
    }
    await this.facultyRepository.save(faculty);
    return await this.findOneById(id);
  }

  async delete(id: number): Promise<void> {
    const faculty = await this.findOneById(id);
    await this.facultyRepository.remove(faculty);
  }
}