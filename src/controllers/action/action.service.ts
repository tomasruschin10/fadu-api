import { Injectable } from '@nestjs/common';
import { ActionRepository } from 'src/modules/database/repositories/actionRepository.service';
import { Action } from 'src/models/action.entity';
import { ActionTypeEnum } from 'src/controllers/actionType/ActionType.enum';
import { ActionResponseDto } from 'src/controllers/action/dto/action-response.dto';
import { plainToClass } from 'class-transformer';

@Injectable()
export class ActionService {
  constructor(private readonly actionRepository: ActionRepository) {}

  async createAction(actionTypeId: number): Promise<ActionResponseDto> {
    const action = await this.actionRepository.create(actionTypeId);
    const actionUpdated = await this.actionRepository.findById(action.id);
    return this.parseToDto(actionUpdated);
  }

  async getAllActions(): Promise<ActionResponseDto[]> {
    const actions = await this.actionRepository.findAll();
    return actions.map(action => this.parseToDto(action));
  }

  async getActionById(id: number): Promise<ActionResponseDto> {
    const action = await this.actionRepository.findById(id);
    return this.parseToDto(action);
  }

  async getActionByActionTypeId(actionTypeId: number): Promise<ActionResponseDto> {
    const action = await this.actionRepository.findByActionTypeId(actionTypeId);
    return this.parseToDto(action);
  }

  async getActionByActionTypeName(actionTypeName: keyof typeof ActionTypeEnum): Promise<ActionResponseDto> {
    const action = await this.actionRepository.findByActionTypeName(actionTypeName);
    return this.parseToDto(action);
  }

  async deleteActionByActionTypeId(actionTypeId: number): Promise<void> {
    await this.actionRepository.deleteByActionTypeId(actionTypeId);
  }

  private parseToDto(action: Action): ActionResponseDto {
    if (!action) return null;
    return plainToClass(ActionResponseDto, action, { 
      excludeExtraneousValues: true,
      enableImplicitConversion: true 
    });
  }
}