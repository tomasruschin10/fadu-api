import { Module } from '@nestjs/common';
import { RewardsRequestsController } from './rewards-requests.controller';
import { SharedModule } from 'src/modules/shared/shared.module';
import { RewardsRequestsService } from './rewards-requests.service';
import { RewardsService } from '../rewards/rewards.service';
import { PassportModule } from '@nestjs/passport';
import { UserService } from '../user/user.service';
import { PushNotificationsService } from '../push-notifications/push-notifications.service';
import { UserActionService } from '../userAction/userAction.service';

@Module({
  controllers: [RewardsRequestsController],
  imports: [PassportModule, SharedModule],
  providers: [RewardsRequestsService, RewardsService, UserService, PushNotificationsService, UserActionService],
})
export class RewardsRequestsModule {}
