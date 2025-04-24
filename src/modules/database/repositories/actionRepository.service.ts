import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Action } from 'src/models/action.entity';

@Injectable()
export class ActionRepository {
  constructor(
    @Inject('ACTIONS_REPOSITORY')
    private actionRepository: Repository<Action>,
  ) {}

  // Implementa métodos para interactuar con la entidad Action
}