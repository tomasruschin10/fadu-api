import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { plainToClass } from 'class-transformer';
import { RewardRepository } from 'src/modules/database/repositories/rewardRepository.service';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { RewardResponseDto } from './dto/reward-response.dto';
import { User } from '@/models/user.entity';

@Injectable()
export class RewardsService {

  constructor(
    private readonly rewardRepository: RewardRepository,
    private readonly userRepository: UserRepository,
  ) { }

  async getAll(
    page: string,
    per_page: string,
    order_by: string,
    order_direction: 'ASC' | 'DESC',
    search: string,
    faculty_id: number | null,
  ): Promise<PaginationResponseDto> {
    const rewards = await this.rewardRepository.getAll(
      page,
      per_page,
      order_by,
      order_direction,
      search,
      faculty_id,
    )

    return rewards as PaginationResponseDto;
  }

  async getById(id: number) {
    const reward = await this.rewardRepository.getById(id)
    return reward;
  }

  async create(request: any) {
    const rewardName = request.name.trim()
    let nameAlreadyUsed = await this.rewardRepository.findReward(rewardName)
    if (nameAlreadyUsed) throw new HttpException('Nombre no disponible', HttpStatus.BAD_REQUEST)

    let reward = await this.rewardRepository.create(request)
    return reward
  }

 async update(id: number, request: any) {
  let rewardExists = await this.rewardRepository.findReward(id.toString())
  if (!rewardExists) throw new HttpException('No encontrado', HttpStatus.BAD_REQUEST)

  const reward = await this.rewardRepository.update(id, request)

  return reward;
 }


  async getNextReward(userId: number) {
    const userOponionPoints = await this.userRepository.getOpinionPoints(userId);
    const user = await this.userRepository.findById(userId) as User;
    const nextReward = await this.rewardRepository.findNextReward(userOponionPoints, user.faculty_id);

    return nextReward;
  }

 async delete(id: number) {
    await this.rewardRepository.delete(id)
    return { statusCode: 200, message: 'Eliminado' }
 }
}
