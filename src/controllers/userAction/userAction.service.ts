import { Injectable, NotFoundException } from '@nestjs/common';
import { UserAction } from 'src/models/user-action.entity';
import { PayloadUserAction } from 'src/controllers/userAction/interfaces/userAction.interface';
import { plainToClass } from 'class-transformer';
import { UserActionRepository } from 'src/modules/database/repositories/userActionRepository.service';
import { UserActionResponseDto } from './dto/userAction.dto';

@Injectable()
export class UserActionService {
  constructor(private readonly userActionRepository: UserActionRepository) {}

  async create(createUserActionDto: PayloadUserAction): Promise<UserActionResponseDto> {
    const userAction = await this.userActionRepository.create(createUserActionDto);
    return this.toResponseDto(userAction);
  }

  async findAll(): Promise<UserActionResponseDto[]> {
    const userActions = await this.userActionRepository.findAll();
    return userActions.map(userAction => this.toResponseDto(userAction));
  }

  async findOne(id: number): Promise<UserActionResponseDto> {
    const userAction = await this.userActionRepository.findOne(id);
    return this.toResponseDto(userAction);
  }

  async update(id: number, updateUserActionDto: PayloadUserAction): Promise<UserActionResponseDto> {
    const userAction = await this.userActionRepository.update(id, updateUserActionDto);
    return this.toResponseDto(userAction);
  }

  async remove(id: number): Promise<void> {
    await this.userActionRepository.remove(id);
  }

  async findByUserId(userId: number): Promise<UserActionResponseDto[]> {
    const userActions = await this.userActionRepository.findByUserId(userId);
    return userActions.map(userAction => this.toResponseDto(userAction));
  }

  async findByActionId(actionId: number): Promise<UserActionResponseDto[]> {
    const userActions = await this.userActionRepository.findByActionId(actionId);
    return userActions.map(userAction => this.toResponseDto(userAction));
  }

  async getTotalPointsForUser(userId: number): Promise<number> {
    return await this.userActionRepository.getTotalPointsForUser(userId);
  }

  private toResponseDto(userAction: UserAction): UserActionResponseDto {
    return plainToClass(UserActionResponseDto, userAction, { excludeExtraneousValues: true });
  }
}