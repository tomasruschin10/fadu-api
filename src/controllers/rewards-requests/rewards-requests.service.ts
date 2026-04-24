import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { RewardRequest } from 'src/models/rewards-requests.entity';
import { Reward } from 'src/models/rewards.entity';
import { RewardRepository } from 'src/modules/database/repositories/rewardRepository.service';
import { RewardsRequestsRepository } from 'src/modules/database/repositories/rewardsRequestsRepository.service';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';
import { RewardsService } from '../rewards/rewards.service';
import { UserService } from '../user/user.service';
import { createDto, rewardRequestCreateDto, rewardRequestUpdateDto } from './dto/createRewardRequest.dto';

@Injectable()
export class RewardsRequestsService {

  constructor(
    private readonly rewardsRequestsRepository: RewardsRequestsRepository,
    private readonly userRepository: UserRepository,
    private readonly rewardRepository: RewardRepository,


    private readonly rewardService: RewardsService,
    private readonly userService: UserService,
  ) { }

  async findAll( page: string, per_page: string, status: string, faculty_id: number | null, startDate?: string, endDate?: string) {
    return this.rewardsRequestsRepository.getAll( page, per_page, faculty_id, status, startDate, endDate);
  }

  async findAllForExport(status: string, startDate?:string, endDate?: string) {
    return this.rewardsRequestsRepository.getAllForExport(status, startDate, endDate);
  }

   async findByUser(page: string, per_page: string, id: number, status: string) {
    await this.userService.findById(id); // Check if the user exists
    return this.rewardsRequestsRepository.findByUser(id, page, per_page);
   }

   async findOne(id: number) {
      let rewardRequestExists = await this.rewardsRequestsRepository.getById(id)
      if (!rewardRequestExists) throw new HttpException('Reward not found', HttpStatus.BAD_REQUEST)

      return rewardRequestExists
   }

   async findByStatus(status: string) {
      return this.rewardsRequestsRepository.findByStatus(status);
    }

   async create(request: createDto ) {
      // TODO: idealmente usar un flag is_guest en la tabla users.
      // Hoy dependemos del email hardcodeado. Si migramos a multi-guest
      // o cambiamos el email, este check queda obsoleto silenciosamente.
      const user = await this.userRepository.findById(request.user_id);
      if (user?.email === 'guest@muyapp.internal') {
        throw new HttpException(
          'Los usuarios invitados no pueden canjear premios. Registrate para empezar a acumular puntos propios.',
          HttpStatus.FORBIDDEN,
        );
      }

      let rewardExists = await this.rewardRepository.getById(request.reward_id) as Reward
      if (!rewardExists) throw new HttpException('Reward not found', HttpStatus.BAD_REQUEST)

      const userOponionPoints = await this.userRepository.getOpinionPoints(request.user_id);

      if (userOponionPoints < rewardExists.points_to_be_claimed) 
        throw new HttpException('No tienes puntos suficientes', HttpStatus.BAD_REQUEST)

      const rewardRequest = await this.rewardsRequestsRepository.create(request)

      return rewardRequest
   }

   async updateStatus(id: number, request: rewardRequestUpdateDto ) {
      let rewardRequestExists = await this.rewardsRequestsRepository.getById(id)
      if (!rewardRequestExists) throw new HttpException('Reward not found', HttpStatus.BAD_REQUEST)

      const rewardRequest = await this.rewardsRequestsRepository.updateStatus(id, request.status)

      return rewardRequest
   }

   async delete(id: number) {
      let rewardRequestExists = await this.rewardsRequestsRepository.getById(id)
      if (!rewardRequestExists) throw new HttpException('Reward not found', HttpStatus.BAD_REQUEST)

      const rewardRequest = await this.rewardsRequestsRepository.delete(id)

      return rewardRequest
   }
}
