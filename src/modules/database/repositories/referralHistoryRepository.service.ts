import { HttpException, HttpStatus, Inject, Injectable } from "@nestjs/common";
import { ReferralHistory } from "src/models/referralHistory.entity";
import { Repository } from "typeorm";

@Injectable()
export class ReferralHistoryRepository { 
  constructor(
    @Inject("REFERRAL_HISTORY_REPOSITORY")
    private referralHistoryRepository: Repository<ReferralHistory>
  ) {}

  async saveReferralHistory(token: string, phoneId: string): Promise<ReferralHistory> {
    const alreadyExists = await this.findReferralHistory(token, phoneId);
    if (alreadyExists) {
      throw new HttpException('Referral history already exists', HttpStatus.CONFLICT);
    }

    const referralHistory = this.referralHistoryRepository.create({token, phoneId});
    return await this.referralHistoryRepository.save(referralHistory);
  }

  async findReferralHistory(
    token: string | null = null,
    phoneId: string | null = null
  ): Promise<ReferralHistory> {
    const queryBuilder = this.referralHistoryRepository.createQueryBuilder('rh');

    if (token !== null) {
      queryBuilder.andWhere('rh.token = :token', { token });
    }

    if (phoneId !== null) {
      queryBuilder.andWhere('rh.phoneId = :phoneId', { phoneId });
    }

    const result = await queryBuilder.getOne();

    return result;
  }
}
