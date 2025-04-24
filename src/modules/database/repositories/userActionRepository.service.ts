import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserAction } from 'src/models/user-action.entity';
import { PayloadUserAction } from 'src/controllers/userAction/interfaces/userAction.interface';

@Injectable()
export class UserActionRepository {
  constructor(
    @Inject('ACTIONS_USER_REPOSITORY')
    private userActionRepository: Repository<UserAction>,
  ) {}

  async create(createUserActionDto: PayloadUserAction): Promise<UserAction> {
    const userAction = this.userActionRepository.create(createUserActionDto);
    return await this.userActionRepository.save(userAction);
  }

  async findAll(): Promise<UserAction[]> {
    return await this.userActionRepository.find({ relations: ['user', 'action'] });
  }

  async findOne(id: number): Promise<UserAction> {
    const userAction = await this.userActionRepository.findOne({ 
      where: { id },
      relations: ['user', 'action']
    });
    if (!userAction) {
      throw new NotFoundException(`UserAction with ID "${id}" not found`);
    }
    return userAction;
  }

  async update(id: number, updateUserActionDto: PayloadUserAction): Promise<UserAction> {
    await this.userActionRepository.update(id, updateUserActionDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.userActionRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`UserAction with ID "${id}" not found`);
    }
  }

  async findByUserId(userId: number): Promise<UserAction[]> {
    return await this.userActionRepository.find({
      where: { user_id: userId },
      relations: ['action']
    });
  }

  async findByActionId(actionId: number): Promise<UserAction[]> {
    return await this.userActionRepository.find({
      where: { action_id: actionId },
      relations: ['user']
    });
  }

  async getTotalPointsForUser(userId: number): Promise<number> {
    const result = await this.userActionRepository
      .createQueryBuilder('userAction')
      .where('userAction.user_id = :userId', { userId })
      .select('SUM(userAction.points_earned)', 'totalPoints')
      .getRawOne();
    
    return result.totalPoints || 0;
  }
}