import { Injectable } from '@nestjs/common';
import { UserModalInteractionRepository } from '../../modules/database/repositories/userModalInteractionRepository.service';
import { PayloadUserModalInteraction } from './interfaces/user-modal-interaction.interface';

@Injectable()
export class UserModalInteractionService {
  constructor(
    private readonly userModalInteractionRepository: UserModalInteractionRepository
  ) {}

  async findAll() {
    return this.userModalInteractionRepository.findAll();
  }

  async findOne(id: number) {
    return this.userModalInteractionRepository.findOne(id);
  }

  async create(payload: PayloadUserModalInteraction) {
    return this.userModalInteractionRepository.updateOrCreateInteraction(payload.user_id, payload.modal_id);
  }

  async update(id: number, updateUserModalInteractionDto: any) {
    return this.userModalInteractionRepository.update(id, updateUserModalInteractionDto);
  }

  async remove(id: number) {
    return this.userModalInteractionRepository.delete(id);
  }
}