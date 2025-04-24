import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Action } from 'src/models/action.entity';
import { ActionTypeEnum } from 'src/controllers/actionType/ActionType.enum';

@Injectable()
export class ActionRepository {
  constructor(
    @Inject('ACTIONS_REPOSITORY')
    private actionRepository: Repository<Action>,
  ) {}

  async create(actionTypeId: number): Promise<Action> {
    const action = this.actionRepository.create({ action_type_id: actionTypeId });
    return await this.actionRepository.save(action);
  }

  async findAll(): Promise<Action[]> {
    return await this.actionRepository.find({ relations: ['type'] });
  }

  async findById(id: number): Promise<Action> {
    return await this.actionRepository.findOne({ where: { id }, relations: ['type'] });
  }

  async findByActionTypeId(actionTypeId: number): Promise<Action> {
    return await this.actionRepository.findOne({ 
      where: { type: { id: actionTypeId } },
      relations: ['actionType']
    });
  }

  async findByActionTypeName(actionTypeName: keyof typeof  ActionTypeEnum): Promise<Action> {
    return await this.actionRepository.findOne({
      where: { type: { type: actionTypeName } },
      relations: ['type']
    });
  }

  async deleteByActionTypeId(actionTypeId: number): Promise<void> {
    await this.actionRepository.delete({ action_type_id: actionTypeId });
  }
}