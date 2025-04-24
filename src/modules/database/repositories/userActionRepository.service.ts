import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserAction } from 'src/models/user-action.entity';

@Injectable()
export class UserActionRepository {
  constructor(
    @Inject('ACTIONS_USER_REPOSITORY')
    private userActionRepository: Repository<UserAction>,
  ) {}

  // Implementa métodos para interactuar con la entidad UserAction
}