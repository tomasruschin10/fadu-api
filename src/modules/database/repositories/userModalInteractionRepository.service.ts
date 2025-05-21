import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Repository, LessThanOrEqual } from 'typeorm';
import { UserModalInteraction } from 'src/models/user-modal-interaction.entity';
import * as moment from 'moment-timezone';
import { PayloadUserModalInteraction } from 'src/controllers/userModalInteraction/interfaces/user-modal-interaction.interface';

@Injectable()
export class UserModalInteractionRepository {
  constructor(
    @Inject('USER_MODAL_INTERACTION_REPOSITORY')
    private userInteractionRepository: Repository<UserModalInteraction>,
  ) {}

  async findAll(): Promise<UserModalInteraction[]> {
    return this.userInteractionRepository.find();
  }

  async findOne(id: number): Promise<UserModalInteraction> {
    const interaction = await this.userInteractionRepository.findOne({ where: { id } });
    if (!interaction) {
      throw new NotFoundException(`UserModalInteraction with ID "${id}" not found`);
    }
    return interaction;
  }

  async create(interactionData: PayloadUserModalInteraction): Promise<UserModalInteraction> {
    const newInteraction = this.userInteractionRepository.create({
      ...interactionData,
      last_viewed: new Date() as any
    });
    return this.userInteractionRepository.save(newInteraction);
  }

  async update(id: number, interactionData: Partial<UserModalInteraction>): Promise<UserModalInteraction> {
    await this.userInteractionRepository.update(id, interactionData);
    return this.findOne(id);
  }

  async delete(id: number): Promise<void> {
    const result = await this.userInteractionRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`UserModalInteraction with ID "${id}" not found`);
    }
  }

  async findByUserAndModal(userId: number, modalId: number): Promise<UserModalInteraction | undefined> {
    return this.userInteractionRepository.findOne({
      where: { user_id: userId, modal_id: modalId }
    });
  }

  async updateOrCreateInteraction(userId: number, modalId: number): Promise<UserModalInteraction> {
    let interaction = await this.findByUserAndModal(userId, modalId);
    if (interaction) {
      interaction.last_viewed = new Date() as any;
      return this.userInteractionRepository.save(interaction);
    } else {
      return this.create({ user_id: userId, modal_id: modalId });
    }
  }

  async getRecentInteractions(userId: number, days: number): Promise<UserModalInteraction[]> {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return this.userInteractionRepository.find({
      where: {
        user_id: userId,
        last_viewed: LessThanOrEqual(date)
      },
      relations: ['modal']
    });
  }
}