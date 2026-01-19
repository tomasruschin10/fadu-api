import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from "typeorm";
import { Reward } from '../../../models/rewards.entity';
import { SharedService } from 'src/modules/shared/shared.service';
import { RewardRequest } from 'src/models/rewards-requests.entity';
import { createDto } from 'src/controllers/rewards-requests/dto/createRewardRequest.dto';
import { RewardsService } from 'src/controllers/rewards/rewards.service';
import { UserService } from 'src/controllers/user/user.service';
import { RewardRepository } from './rewardRepository.service';
import { UserRepository } from './userRepository.service';
import { RewardsRequestStatus } from 'src/controllers/rewards-requests/enum/status.enum';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { RewardRequestResponseDto } from 'src/controllers/rewards-requests/dto/reward-request-response.dto';
import { plainToClass } from 'class-transformer';
import { parseDate } from 'src/utils/helpers';

@Injectable()
export class RewardsRequestsRepository {
    constructor(
        @Inject('REWARD_REQUEST_REPOSITORY')
        private rewardRequestRepository: Repository<RewardRequest>,
        private sharedService: SharedService,
        private rewardRepository: RewardRepository,
        private userRepository: UserRepository
    ) { }

  async getAll(
    page: string,
    per_page: string,
    faculty_id: number | null,
    status?: string,
    startDate?: string,
    endDate?: string 
  ): Promise<PaginationResponseDto<RewardRequestResponseDto[]>> {
    const pageNumber = parseInt(page);
    const perPageNumber = parseInt(per_page);
    const offset = (pageNumber - 1) * perPageNumber;
  
    const queryBuilder = this.rewardRequestRepository.createQueryBuilder('t')
      .leftJoinAndSelect('t.user', 'user')
      .leftJoinAndSelect('t.reward', 'reward')
      .orderBy('t.id', 'DESC');
  
    let filtersQueries: string[] = [];
    let filtersValues: Record<string, any> = {};
  
    if (status) {
      filtersQueries.push('t.status = :status');
      filtersValues['status'] = status;
    }
  
    if (startDate && endDate) {
      const parsedEndDate = parseDate(endDate);
      parsedEndDate.setHours(23, 59, 59, 999);
      
      filtersQueries.push('t.created_at BETWEEN :startDate AND :endDate');
      filtersValues['startDate'] = parseDate(startDate);
      filtersValues['endDate'] = parsedEndDate;
    }
  
    if (faculty_id !== null && faculty_id !== undefined) {
      filtersQueries.push('user.faculty_id = :faculty_id');
      filtersValues['faculty_id'] = +faculty_id;
    }
  
    if (filtersQueries.length > 0) {
      queryBuilder.where(filtersQueries.join(' AND '), filtersValues);
    }
  
    const [queryResult, total] = await queryBuilder
      .skip(offset)
      .take(perPageNumber)
      .getManyAndCount();
  
    const data = plainToClass(RewardRequestResponseDto, queryResult, { 
      excludeExtraneousValues: true 
    });
  
    const totalPages = Math.ceil(total / perPageNumber);
  
    return {
      data,
      meta: {
        current_page: pageNumber,
        total_elements: total,
        per_page: perPageNumber,
        total_pages: totalPages,
        next_page: pageNumber < totalPages ? pageNumber + 1 : null,
        previous_page: pageNumber > 1 ? pageNumber - 1 : null,
      }
    };
  }

  async getAllForExport(
    status?: string,
    startDate?: string,
    endDate?: string
  ) {
    const query = this.rewardRequestRepository.createQueryBuilder('t')
      .leftJoinAndSelect('t.user', 'user')
      .leftJoinAndSelect('t.reward', 'reward')
      .orderBy('t.id', 'DESC');

    if (status) {
      query.where('t.status = :status', { status });
    }
    if (startDate && endDate) {
      const parseDate = (dateString: string) => {
          const [day, month, year] = dateString.split('-').map(Number);
          return new Date(year, month - 1, day);
      };
      query.where('t.created_at BETWEEN :startDate AND :endDate', { 
        startDate: parseDate(startDate),
        endDate: parseDate(endDate).setHours(23, 59, 59, 999)
      });
    }
    const rewardRequests = await query.getMany()
    const parsedData = plainToClass(RewardRequestResponseDto, rewardRequests, { excludeExtraneousValues: true });
    return parsedData;
  }

  async findByUser(
    id: number,
    page: string,
    per_page: string,
    status?: string
  ): Promise<PaginationResponseDto> {
    const offset = (parseInt(page) - 1) * parseInt(per_page);

    const rewardRequest = await this.rewardRequestRepository.createQueryBuilder('t')
      .leftJoinAndSelect('t.user', 'user')
      .leftJoinAndSelect('t.reward', 'reward')
      .where(`user.id = ${id}`)
      .skip(offset)
      .take(parseInt(per_page))
      .getMany()

    const data = plainToClass(RewardRequestResponseDto, rewardRequest, { excludeExtraneousValues: true });
    return await this.sharedService.formatPagination(page, per_page, data, this.rewardRequestRepository)
  }

  async findByStatus(status: string): Promise<RewardRequest[]> {
    const rewardRequests = await this.rewardRequestRepository.createQueryBuilder('t')
        .leftJoinAndSelect('t.user', 'user')
        .leftJoinAndSelect('t.reward', 'reward')
        .where('t.status = :status', { status })
        .orderBy('t.id', 'DESC')
        .getMany();

    return rewardRequests;
}

  async getById(id: number): Promise<RewardRequest | string> {
    const rewardRequest = await this.rewardRequestRepository.createQueryBuilder('t')
      .leftJoinAndSelect('t.user', 'user')
      .leftJoinAndSelect('t.reward', 'reward')
      .where(`t.id = ${id}`)
      .getOne()
    if (!rewardRequest) {
      throw new HttpException('No encontrado', HttpStatus.NOT_FOUND);
    }
    return rewardRequest;
  }

    async create(request: createDto): Promise<any> {

      const reward = await this.rewardRepository.getById(request.reward_id)
      const user = await this.userRepository.findById(request.user_id)

      const rewardRequest = this.rewardRequestRepository.create()

      rewardRequest.reward = reward as Reward
      rewardRequest.user = user

      await this.rewardRequestRepository.save(rewardRequest)

      return rewardRequest
    }

  //   // async create(request): Promise<any> {
  //   //     //save reward
  //   //     const reward = await this.rewardsRepository.create(request)
  //   //     await this.rewardsRepository.save(reward)

  //   //     //return
  //   //     return reward
  //   // }

  //   async findReward(reward: string): Promise<Reward> {
  //       return this.rewardRepository.createQueryBuilder('t')
  //           .where(`t.name = '${reward}' OR t.id = '${reward}'`)
  //           .getOne();
  //   }

  //   // async getAll(): Promise<reward[] | string> {
  //   //     return await this.rewardsRepository.createQueryBuilder('t')
  //   //         .orderBy('t.id', 'DESC')
  //   //         .getMany()
  //   // }


  //   // async getById(id): Promise<reward | string> {
  //   //     const reward = await this.rewardsRepository.createQueryBuilder('t')
  //   //         .where(`t.id = ${id}`)
  //   //         .getOne()
  //   //     if (!reward) {
  //   //         throw new HttpException('error! record not found', HttpStatus.NOT_FOUND);
  //   //     }
  //   //     return reward;
  //   // }



  //   async update(id: number, request): Promise<any> {
  //     let reward = await this.rewardRepository.findOne(id);
  //     if (!reward)
  //       throw new HttpException('No encontrado', HttpStatus.NOT_FOUND);

  //     reward = await this.sharedService.updateObject(reward, request)

  //     await this.rewardRepository.save(reward);

  //     return reward;
  //   }


    async updateStatus(id: number, status: string): Promise<any> {
      let rewardRequest = await this.rewardRequestRepository.findOne(id);

      if (!rewardRequest)
        throw new HttpException('No encontrado', HttpStatus.NOT_FOUND);

      const isAlreadyApproved = rewardRequest.status === RewardsRequestStatus.APPROVED;
      if (isAlreadyApproved)
        throw new HttpException('Solicitud ya fue aprovada', HttpStatus.BAD_REQUEST)

      const isAlreadyRejected = rewardRequest.status === RewardsRequestStatus.REJECTED;
      if (isAlreadyRejected)
        throw new HttpException('Solicitud ya fue rechazada', HttpStatus.BAD_REQUEST)

      rewardRequest = await this.sharedService.updateObject(rewardRequest, {status})

      await this.rewardRequestRepository.save(rewardRequest);

      return {statusCode: 200, message: 'Actualizado'};
    }

    async delete(id): Promise<any> {
      const rewardRequest = await this.rewardRequestRepository.findOne(id);

      if (!rewardRequest)
        throw new HttpException('No encontrado', HttpStatus.NOT_FOUND);

      const isAlreadyApproved = rewardRequest.status === RewardsRequestStatus.APPROVED;
      if (isAlreadyApproved)
        throw new HttpException('Solicitud ya fue aprovada', HttpStatus.BAD_REQUEST)

      const isAlreadyRejected = rewardRequest.status === RewardsRequestStatus.REJECTED;
      if (isAlreadyRejected)
        throw new HttpException('Solicitud ya fue rechazada', HttpStatus.BAD_REQUEST)

      await this.rewardRequestRepository.delete(rewardRequest.id);

      return {statusCode: 200, message: 'Eliminado'};
    }

}
