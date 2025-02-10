import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PushNotificationsService } from '../push-notifications/push-notifications.service';
import { TaskService } from './task.service';

@Module({
  providers: [TaskService, PushNotificationsService],
  imports: [SharedModule]
})
export class TaskModule {}
