import { Injectable } from '@nestjs/common';
import { ModalRepository } from '../../modules/database/repositories/modalRepository.service';
import { UserModalInteractionRepository } from '../../modules/database/repositories/userModalInteractionRepository.service';
import { PayloadModal } from './interfaces/modal.interface';

@Injectable()
export class ModalService {
  constructor(
    private readonly modalRepository: ModalRepository,
    private readonly userModalInteractionRepository: UserModalInteractionRepository
  ) {}

  findAll() {
    return this.modalRepository.findAll();
  }

  findOne(id: number) {
    return this.modalRepository.findOne(id);
  }

  create(createModalDto: PayloadModal) {
    return this.modalRepository.create(createModalDto);
  }

  update(id: number, updateModalDto: PayloadModal) {
    return this.modalRepository.update(id, updateModalDto);
  }

  remove(id: number) {
    return this.modalRepository.delete(id);
  }

  async getActiveModalsForUser(userId: number, careerId: number | null) {
    const activeModals = await this.modalRepository.getActiveModals(careerId);
    const filteredModals = [];

    for (const modal of activeModals) {
      const interaction = await this.userModalInteractionRepository.findByUserAndModal(userId, modal.id);
      
      if (!interaction || this.shouldShowModal(modal, interaction)) {
        filteredModals.push(modal);
      }
    }

    return filteredModals;
  }

  private shouldShowModal(modal: any, interaction: any): boolean {
    if (!interaction) return true;

    const now = new Date();
    const lastViewed = new Date(interaction.last_viewed);

    switch (modal.display_frequency) {
      case 0: // always show
        return true;
      case 1: // once per session
        // This would need to be handled client-side
        return false;
      case 2: // once per day
        return now.getDate() !== lastViewed.getDate() || 
               now.getMonth() !== lastViewed.getMonth() || 
               now.getFullYear() !== lastViewed.getFullYear();
      // Add more cases as needed
      default:
        return false;
    }
  }
}