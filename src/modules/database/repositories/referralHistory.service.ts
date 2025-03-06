import { Inject, Injectable } from "@nestjs/common";
import { ReferralHistory } from "src/models/referralHistory.entity";
import { Repository } from "typeorm";

@Injectable()
export class ReferralHistoryRepository { 
  constructor(
    @Inject("REFERRAL_HISTORY_REPOSITORY")
    private referralHistoryRepository: Repository<ReferralHistory>
  ) {}

}
