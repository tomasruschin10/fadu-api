import { Module } from '@nestjs/common';
import { RewardsController } from './rewards.controller';
import { RewardsService } from './rewards.service';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PushNotificationsService } from '../push-notifications/push-notifications.service';

@Module({
  controllers: [RewardsController],
  providers: [RewardsService, PushNotificationsService],
  imports: [SharedModule]
})
export class RewardsModule {}
