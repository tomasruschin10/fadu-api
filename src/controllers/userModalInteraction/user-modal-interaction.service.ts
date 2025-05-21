import { Injectable } from '@nestjs/common';
import { UserModalInteractionRepository } from '../../modules/database/repositories/userModalInteractionRepository.service';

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

  async create(createUserModalInteractionDto: any) {
    return this.userModalInteractionRepository.create(createUserModalInteractionDto);
  }

  async update(id: number, updateUserModalInteractionDto: any) {
    return this.userModalInteractionRepository.update(id, updateUserModalInteractionDto);
  }

  async remove(id: number) {
    return this.userModalInteractionRepository.delete(id);
  }
}