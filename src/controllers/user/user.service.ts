import {forwardRef, HttpStatus, Inject, Injectable} from '@nestjs/common';
import {User} from 'src/models/user.entity';
import { WinstonLogger } from '@payk/nestjs-winston';
import { ReferralHistoryRepository } from 'src/modules/database/repositories/referralHistoryRepository.service';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';
import { SharedService } from 'src/modules/shared/shared.service';
import { userDto } from 'src/controllers/user/dto/UserDto.dto';
import { plainToClass } from 'class-transformer';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { UserActionService } from '../userAction/userAction.service';
import { UserWithcounters } from './interfaces/user.interfaces';

@Injectable()
export class UserService {
    private readonly logger = new WinstonLogger(UserService.name);

    constructor(
      private readonly userRepository: UserRepository,
      private readonly referralHistoryRepository: ReferralHistoryRepository,
      private sharedService: SharedService,
      private readonly userActionService: UserActionService,
    ) {}

    async getAll(id: number, page: string, per_page: string, search: string){
        const users = await this.userRepository.getAll(id, page, per_page, search)

      const filters = {
        filtersQueries: [
          'ur.role_id = :role_id',
          '( t.username LIKE :search OR t.name LIKE :search OR t.lastname LIKE :search OR t.email LIKE :search )'
        ],
        filtersValues: { 
          role_id: id ? id : '',
          search: `%${search}%`
        },
      };

      const repository = this.userRepository.getRepository();
      const relations = [{name: 'userRole', abreviation: 'ur'}]
      const response = await this.sharedService.formatPagination(page, per_page, users, repository, filters, 0, relations )
      return response;
     }

     async findById(id:number){
        const user = await this.userRepository.findById(id)
        return user;
     }

     async deleteUser(id:number) {
      const user = await this.userRepository.delete(id)
      return user;
   }

   async getUserReferralToken(id: number): Promise<string> {
    const token = await this.userRepository.getReferralToken(id)
    return token;
   }

   async saveReferral(token: string, phoneId: string): Promise<string> {
    this.logger.info(`Saving referral history for token: ${token} and phoneId: ${phoneId}`);
    await this.referralHistoryRepository.saveReferralHistory(token, phoneId);
    const user = await this.userRepository.getUserByToken(token);
    if (!user) {
      this.logger.error(`No user found for token: ${token}`);
      return 'No user found for token';
    }
    await this.userActionService.checkAndCreateAction('INVITE_FRIEND', user.id);
    return 'Referral history saved successfully!';
   }

   async search(
    search: string,
    page: string,
    per_page: string,
  ): Promise<User[] | PaginationResponseDto> {
    const users = await this.userRepository.search( page, per_page, search )

    const filters = {
      filtersQueries: [
        't.name LIKE :search',
        't.lastname LIKE :search',
        't.email LIKE :search',
        't.username LIKE :search'
      ],
      filtersValues: { search: `%${search}%` },
      joinString: ' OR '
    };

    const repositoty = this.userRepository.getRepository();
    const data = plainToClass(userDto, users, { excludeExtraneousValues: true });
    const response = await this.sharedService.formatPagination(page, per_page, data, repositoty, filters)

    return response;
  }

  async getUsersByPoints(page: number, per_page: number, orderby: 'referralCount' | 'opinionCount' | 'rewardRequestsCount' | 'actionPoints' | 'totalPoints'): Promise<PaginationResponseDto<userDto[]>> {
    const data = await this.userRepository.getUsersRankedByPoints(page, per_page, orderby)
    const parsedData = {
      data: data.data.map(usr => plainToClass(userDto, usr, { excludeExtraneousValues: true })),
      meta: data.meta,
    }
    return parsedData;
  }

  getUserPoints(id: number): Promise<number> {
    return this.userRepository.getOpinionPoints(id);
  }
}
