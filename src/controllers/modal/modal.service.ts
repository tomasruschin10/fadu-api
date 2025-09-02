import { Injectable, Logger } from '@nestjs/common';
import { ModalRepository } from '../../modules/database/repositories/modalRepository.service';
import { UserModalInteractionRepository } from '../../modules/database/repositories/userModalInteractionRepository.service';
import { PayloadModal } from './interfaces/modal.interface';
import { ImageRepository } from 'src/modules/database/repositories/imageRepository.service';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';
import { Modal } from 'src/models/modal.entity';
import { ModalDto } from './dto/modal-response.dto';
import { plainToClass } from 'class-transformer';
import { CareerRepository } from '@/modules/database/repositories/careerRepository.service';

@Injectable()
export class ModalService {
  private readonly logger = new Logger(ModalService.name);

  constructor(
    private readonly modalRepository: ModalRepository,
    private readonly userModalInteractionRepository: UserModalInteractionRepository,
    private readonly imageRepository: ImageRepository,
    private readonly userRepository: UserRepository,
    private readonly careerRepository: CareerRepository,
  ) {}

  findAll(faculty_id: number | null) {
    return this.modalRepository.findAll(faculty_id);
  }

  findOne(id: number) {
    return this.modalRepository.findOne(id);
  }

  async create(createModalDto: PayloadModal, image?: { url:string, name:string }) {
    this.logger.log(`Creating modal with payload: ${JSON.stringify(createModalDto)}`);

    if (image) {
      createModalDto.image_id = (await this.imageRepository.create(image)).id;
      this.logger.log(`Image provided: ${JSON.stringify(image)}`);
    } else {
      createModalDto.image_id = null;
    }

    if (createModalDto.career_id !== undefined && createModalDto.career_id) {
      const careerId = Number(createModalDto.career_id);
      createModalDto.career_id = !isNaN(careerId) ? careerId : null;
    } else {
      createModalDto.career_id = null;
    }

    createModalDto.is_active =createModalDto.is_active && createModalDto.is_active === "true"

    const createdModal = await this.modalRepository.create(createModalDto);
    this.logger.log(`Modal created with id: ${createdModal.id}`);
    return this.toResponseDto(createdModal);
  }

  async update(id: number, updateModalDto: PayloadModal, image?: { url:string, name:string }):Promise<ModalDto> {
    this.logger.log(`Updating modal with id: ${id}`);
    this.logger.log(`Update payload: ${JSON.stringify(updateModalDto)}`);
    if (image) {
      this.logger.log(`Image provided: ${JSON.stringify(image)}`);
    }

    const modal = await this.modalRepository.findOne(id);

    if (image) {
      updateModalDto.image_id = (await this.imageRepository.create(image)).id;
    }

    if (updateModalDto.career_id !== undefined && updateModalDto.career_id) {
      const careerId = Number(updateModalDto.career_id);
      updateModalDto.career_id = !isNaN(careerId) ? careerId : null;
    } else {
      updateModalDto.career_id = null;
    }

    updateModalDto.is_active =updateModalDto.is_active && updateModalDto.is_active === "true"

    Object.assign(modal, updateModalDto);

    const updatedModal = await this.modalRepository.update(id, modal);
    this.logger.log(`Modal updated successfully`);
    return this.toResponseDto(updatedModal);
  }

  remove(id: number) {
    return this.modalRepository.delete(id);
  }

  async getActiveModalsForUser(userId: number): Promise<ModalDto> {
    const careerId = await this.getCareerUser(userId);
    const career = await this.careerRepository.getById(careerId);

    const activeModals = await this.modalRepository.getActiveModals(careerId, career.faculty_id);
    const filteredModals = [];

    for (const modal of activeModals) {
      const interaction = await this.userModalInteractionRepository.findByUserAndModal(userId, modal.id);
      
      if (!interaction || this.shouldShowModal(modal, interaction)) {
        filteredModals.push(modal);
        break;
      }
    }

    let modal: Modal | null = null

    if (filteredModals.length > 0) {
      modal = filteredModals[0];
    }

    return this.toResponseDto(modal);
  }

  private shouldShowModal(modal: any, interaction: any): boolean {
    if (!interaction) return true;
  
    const now = new Date();
    const lastViewed = new Date(interaction.last_viewed);
  
    switch (modal.display_frequency) {
      case 0: // always show
        return true;
      case 1: // once per day
        return this.isDifferentDay(now, lastViewed);
      case 2: // once per week
        return this.isAtLeastOneWeekApart(now, lastViewed);
      case 3: // once per month
        return this.isDifferentMonth(now, lastViewed);
      default:
        return false;
    }
  }
  
  private isDifferentDay(date1: Date, date2: Date): boolean {
    return date1.getDate() !== date2.getDate() ||
           date1.getMonth() !== date2.getMonth() ||
           date1.getFullYear() !== date2.getFullYear();
  }
  
  private isAtLeastOneWeekApart(date1: Date, date2: Date): boolean {
    const oneWeekInMilliseconds = 7 * 24 * 60 * 60 * 1000;
    const timeDifference = Math.abs(date1.getTime() - date2.getTime());
    return timeDifference >= oneWeekInMilliseconds;
  }
  
  private isDifferentMonth(date1: Date, date2: Date): boolean {
    return date1.getMonth() !== date2.getMonth() ||
           date1.getFullYear() !== date2.getFullYear();
  }

  private async getCareerUser(userId:number):Promise<null | number> {
    const data = await this.userRepository.findById(userId);
    const careerId = data.career_id;
    if (data.userRole[0] && data.userRole[0].role_id !== 2) {
      return null;
    }
    return careerId;
  }

  private toResponseDto(modal: Modal): ModalDto {
    return plainToClass(ModalDto, modal, { excludeExtraneousValues: true });
  }
}