
import { Injectable, Inject } from "@nestjs/common";
import { createScheduleDto } from "src/controllers/push-notifications/dto/createScheduleDto.dto";
import { ScheduledPushNotification } from "src/models/scheduled_push_notification.entity";
import { Repository } from "typeorm";

@Injectable()
export class ScheduledPushNotificationRepository {

  constructor(
    @Inject("SCHEDULED_PUSH_NOTIFICATION_REPOSITORY")
    private scheduledPushNotificationRepository: Repository<ScheduledPushNotification>
  ) {}

  async create(request: createScheduleDto): Promise<any> {
    const pushNotification = this.scheduledPushNotificationRepository.create(request)
    await this.scheduledPushNotificationRepository.save(pushNotification)

    return pushNotification
  }
}
