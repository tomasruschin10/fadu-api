import { Injectable, NotFoundException } from '@nestjs/common';
import { ActionTypeRepository } from 'src/modules/database/repositories/actionTypeRepository.service';
import { ActionTypeResponseDto } from './dto/actionType-response.dto';
import { PayloadActionType } from './interfaces/actionType.interface';
import { plainToClass } from 'class-transformer';
import { ActionType } from 'src/models/action-type.entity';

@Injectable()
export class ActionTypeService {
  constructor(private readonly actionTypeRepository: ActionTypeRepository) {}

  async create(data: PayloadActionType): Promise<ActionTypeResponseDto> {
    const actionType = await this.actionTypeRepository.create(data);
    return this.toDto(actionType);
  }

  async findAll(): Promise<ActionTypeResponseDto[]> {
    const actionTypes = await this.actionTypeRepository.findAll();
    return actionTypes.map(actionType => this.toDto(actionType));
  }

  async findOne(id: number): Promise<ActionTypeResponseDto> {
    const actionType = await this.actionTypeRepository.findById(id);
    if (!actionType) {
      throw new NotFoundException(`ActionType with ID ${id} not found`);
    }
    return this.toDto(actionType);
  }

  async update(id: number, data: PayloadActionType): Promise<ActionTypeResponseDto> {
    const updatedActionType = await this.actionTypeRepository.update(id, data);
    if (!updatedActionType) {
      throw new NotFoundException(`ActionType with ID ${id} not found`);
    }
    return this.toDto(updatedActionType);
  }

  async remove(id: number): Promise<void> {
    const actionType = await this.actionTypeRepository.findById(id);
    if (!actionType) {
      throw new NotFoundException(`ActionType with ID ${id} not found`);
    }
    await this.actionTypeRepository.delete(id);
  }

  private toDto(actionType: ActionType): ActionTypeResponseDto {
    return plainToClass(ActionTypeResponseDto, actionType, { excludeExtraneousValues: true });
  }
}