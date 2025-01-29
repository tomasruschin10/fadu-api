import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';

@Injectable()
export class OpinionPointsService {

  constructor(
    private readonly userRepository: UserRepository,
  ) { }

  async getPoints(id: number): Promise<number> {
    return await this.userRepository.getOpinionPoints(id);
  }

}
