import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { PushNotificationsService } from '../push-notifications/push-notifications.service';

@Injectable()
export class TaskService {
  private readonly logger = new Logger(TaskService.name);

  constructor(
    private pushNotificationsService: PushNotificationsService
  ) { }

  @Cron('*/5 * * * *')
  async handleCron() {
    await this.pushNotificationsService.sendAllPendingNotification()
    this.logger.log('All notifications push sent successfully')
  }
}
