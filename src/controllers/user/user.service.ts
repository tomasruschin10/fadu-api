import {HttpStatus, Injectable} from '@nestjs/common';
import { ReferralHistoryRepository } from 'src/modules/database/repositories/referralHistoryRepository.service';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';
@Injectable()
export class UserService {
    // private readonly logger = new WinstonLogger(AuthService.name);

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
    await this.referralHistoryRepository.saveReferralHistory(token, phoneId);
    return 'Referral history saved successfully!';
   }
}
