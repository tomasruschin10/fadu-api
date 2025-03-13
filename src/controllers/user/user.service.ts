import {HttpStatus, Injectable} from '@nestjs/common';
import { WinstonLogger } from '@payk/nestjs-winston';
import { ReferralHistoryRepository } from 'src/modules/database/repositories/referralHistoryRepository.service';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';
@Injectable()
export class UserService {
    private readonly logger = new WinstonLogger(UserService.name);

    constructor(
      private readonly userRepository: UserRepository,
      private readonly referralHistoryRepository: ReferralHistoryRepository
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
}
