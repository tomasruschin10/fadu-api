import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Repository, LessThanOrEqual, MoreThanOrEqual, IsNull } from 'typeorm';
import { Modal } from 'src/models/modal.entity';
import { PayloadModal } from 'src/controllers/modal/interfaces/modal.interface';


@Injectable()
export class ModalRepository {
  constructor(
    @Inject('MODAL_REPOSITORY')
    private modalRepository: Repository<Modal>,
  ) {}

  async findAll(faculty_id: number | null): Promise<Modal[]> {
    return this.modalRepository.find({
      relations: ['image', 'career'],
      where: { faculty_id: faculty_id || null },
      order: {
        id: 'DESC'
      }
    });
  }

  async findOne(id: number): Promise<Modal> {
    const modal = await this.modalRepository.findOne({ where: { id } });
    if (!modal) {
      throw new NotFoundException(`Modal with ID "${id}" not found`);
    }
    return modal;
  }

  async create(modalData: PayloadModal): Promise<Modal> {
    const newModal = this.modalRepository.create(modalData);
    return this.modalRepository.save(newModal);
  }

  async update(id: number, modalData: PayloadModal): Promise<Modal> {
    await this.modalRepository.update(id, modalData);
    return this.findOne(id);
  }

  async delete(id: number): Promise<void> {
    const result = await this.modalRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Modal with ID "${id}" not found`);
    }
  }

  async getActiveModals(careerId: number | null, faculty_id: number | null, currentDate: Date = new Date()): Promise<Modal[]> {
    return this.modalRepository.find({
      where: [
        {
          is_active: true,
          date_start: LessThanOrEqual(currentDate),
          date_end: MoreThanOrEqual(currentDate),
          career_id: IsNull(),
          faculty_id: faculty_id
        },
        {
          is_active: true,
          date_start: LessThanOrEqual(currentDate),
          date_end: MoreThanOrEqual(currentDate),
          career_id: careerId,
          faculty_id: faculty_id
        }
      ],
      relations: ['image', 'career'],
      order: {
        id: 'ASC'
      }
    });
  }

  async toggleActive(id: number): Promise<Modal> {
    const modal = await this.findOne(id);
    modal.is_active = !modal.is_active;
    return this.modalRepository.save(modal);
  }

  async findByCareer(careerId: number): Promise<Modal[]> {
    return this.modalRepository.find({
      where: { career_id: careerId },
      relations: ['image', 'career']
    });
  }
}