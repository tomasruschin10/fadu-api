import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PushNotificationsService } from './push-notifications.service';

@Module({
  providers: [PushNotificationsService],
  imports: [SharedModule]
})
export class PushNotificationsModule {}
