import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RewardsController } from './rewards.controller';
import { RewardsService } from './rewards.service';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PushNotificationsService } from '../push-notifications/push-notifications.service';
import { UserRole } from 'src/models/userRole.entity';
import { AdminGuard } from '../auth/admin.guard';

@Module({
  controllers: [RewardsController],
  providers: [RewardsService, PushNotificationsService, AdminGuard],
  imports: [SharedModule, TypeOrmModule.forFeature([UserRole])]
})
export class RewardsModule {}
