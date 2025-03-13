import {HttpStatus, Injectable} from '@nestjs/common';
import {User} from 'src/models/user.entity';
import { WinstonLogger } from '@payk/nestjs-winston';
import { ReferralHistoryRepository } from 'src/modules/database/repositories/referralHistoryRepository.service';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';
import { SharedService } from 'src/modules/shared/shared.service';
import { userDto } from 'src/controllers/user/dto/UserDto.dto';
import { plainToClass } from 'class-transformer';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';

@Injectable()
export class UserService {
    private readonly logger = new WinstonLogger(UserService.name);

    constructor(
      private readonly userRepository: UserRepository,
      private readonly referralHistoryRepository: ReferralHistoryRepository,
      private sharedService: SharedService
    ) {}

     async getAll(id){
        const users = await this.userRepository.getAll(id)
        return users;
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
    this.logger.error('ELVIS');
    this.logger.info(`Saving referral history for token: ${token} and phoneId: ${phoneId}`);
    await this.referralHistoryRepository.saveReferralHistory(token, phoneId);
    return 'Referral history saved successfully!';
   }

   async search(
    search: string,
    page: string,
    per_page: string,
  ): Promise<User[] | PaginationResponseDto> {
    const users = await this.userRepository.search( page, per_page, search )
    console.log(users)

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
}
