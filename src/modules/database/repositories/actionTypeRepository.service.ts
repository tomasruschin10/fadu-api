import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActionType } from 'src/models/action-type.entity';
import { PayloadActionType } from 'src/controllers/actionType/interfaces/actionType.interface';
import { ActionTypeEnum } from 'src/controllers/actionType/ActionType.enum';

@Injectable()
export class ActionTypeRepository {
  constructor(
    @Inject('ACTIONS_TYPE_REPOSITORY')
    private actionTypeRepository: Repository<ActionType>,
  ) {}

  async create(data: PayloadActionType): Promise<ActionType> {
    const actionType = this.actionTypeRepository.create(data);
    return await this.actionTypeRepository.save(actionType);
  }

  async findAll(): Promise<ActionType[]> {
    return await this.actionTypeRepository.find();
  }

  async findByName(name: keyof typeof ActionTypeEnum): Promise<ActionType> {
    return await this.actionTypeRepository.findOne({ where: { type: name } });
  }

  async findById(id: number): Promise<ActionType> {
    return await this.actionTypeRepository.findOne(id);
  }

  async update(id: number, data: PayloadActionType): Promise<ActionType> {
    await this.actionTypeRepository.update(id, data);
    return await this.actionTypeRepository.findOne(id);
  }

  async delete(id: number): Promise<void> {
    await this.actionTypeRepository.delete(id);
  }
}