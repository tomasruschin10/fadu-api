import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from "typeorm";
import { Reward } from '../../../models/rewards.entity';
import { SharedService } from 'src/modules/shared/shared.service';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { plainToClass } from 'class-transformer';
import { RewardResponseDto } from 'src/controllers/rewards/dto/reward-response.dto';

@Injectable()
export class RewardRepository {
    constructor(
        @Inject('REWARD_REPOSITORY')
        private rewardRepository: Repository<Reward>,
        private sharedService: SharedService
    ) { }

  async getAll(
    page: string,
    per_page: string,
    order_by: string,
    order_direction: 'ASC' | 'DESC',
    search: string,
    faculty_id: number | null,
  ): Promise<Reward[] | string | PaginationResponseDto> {

    const valid_order_by_options: string[] = ['id', 'points_to_be_claimed'];
    if (!valid_order_by_options.includes(order_by)) 
      throw new HttpException('Atributo no disponible para ordenamiento', HttpStatus.BAD_REQUEST)

    const valid_order_directions: string[] = ['ASC', 'DESC'];
    if (!valid_order_directions.includes(order_direction)) 
      throw new HttpException('Ordanamiento invalido', HttpStatus.BAD_REQUEST)


    const offset = (parseInt(page) - 1) * parseInt(per_page);
    const query = await this.rewardRepository.createQueryBuilder('t')
      .leftJoinAndSelect('t.rewardRequests', 'rewardRequests')
      .where('t.name LIKE :searchTerm', { searchTerm: `%${search}%` })
      .orWhere('t.description LIKE :searchTerm', { searchTerm: `%${search}%` })
      .orderBy(`t.${order_by}`, order_direction)
      .skip(offset)
      .take(parseInt(per_page));
      
    if (faculty_id) {
        query.andWhere('t.faculty_id = :faculty_id', { faculty_id });
    }
    
    const results = await query.getMany()

    const addParameter = results.map(reward => ({ ...reward, amount_available: reward.amount_available }));
    const rewardsUnavailable = addParameter.filter(reward => reward.amount_available == 0).length;
    const filteredRewards = addParameter.filter(reward =>  +reward.amount_available > 0);
    const data = plainToClass(RewardResponseDto, filteredRewards, { excludeExtraneousValues: true });
    const response = await this.sharedService.formatPagination(page, per_page, data, this.rewardRepository, { filtersQueries: [], filtersValues: {} }, rewardsUnavailable)
    return response;
  }

  async getById(id): Promise<Reward | string> {
    const reward = await this.rewardRepository.createQueryBuilder('t')
      .where(`t.id = ${id}`)
      .getOne()
    if (!reward) {
      throw new HttpException('No encontrado', HttpStatus.NOT_FOUND);
    }
    return reward;
  }

    async create(request): Promise<any> {
      const reward = await this.rewardRepository.create(request)
      await this.rewardRepository.save(reward)

      return reward
    }

    async findReward(reward: string): Promise<Reward> {
        return this.rewardRepository.createQueryBuilder('t')
            .where(`t.name = '${reward}' OR t.id = '${reward}'`)
            .getOne();
    }

    async findNextReward(opinionPoints: number, faculty_id: number | null): Promise<Reward | null> {
      const rewardsQuery = this.rewardRepository.createQueryBuilder('reward')
        .leftJoinAndSelect('reward.rewardRequests', 'rewardRequests')
        .where('reward.points_to_be_claimed > :opinionPoints', { opinionPoints })
        .orderBy('reward.points_to_be_claimed', 'ASC');
      
      if (faculty_id) {
        rewardsQuery.andWhere('reward.faculty_id = :faculty_id', { faculty_id });
      }

      const rewards = await rewardsQuery.getMany();

      for (const reward of rewards) {
        const availableAmount = reward.amount_available;
        if (typeof availableAmount === 'number' && availableAmount > 0) {
          return reward;
        }
      }

      return null;
    }

    async update(id: number, request): Promise<Reward> {
      let reward = await this.rewardRepository.findOne(id);
      if (!reward)
        throw new HttpException('No encontrado', HttpStatus.NOT_FOUND);

      reward = await this.sharedService.updateObject(reward, request)

      await this.rewardRepository.save(reward);

      return reward;
    }

    async delete(id): Promise<any> {
      const reward = await this.rewardRepository.findOne(id);
      if (!reward)
        throw new HttpException('No encontrado', HttpStatus.NOT_FOUND);
      await this.rewardRepository.delete(reward.id);

      return reward;
    }

}
