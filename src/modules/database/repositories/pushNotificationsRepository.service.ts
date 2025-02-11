
import { Injectable, Inject, NotFoundException, NotAcceptableException } from "@nestjs/common";
import { plainToClass } from "class-transformer";
import { createScheduleDto } from "src/controllers/push-notifications/dto/createScheduleDto.dto";
import { responsePushNotificationDto } from "src/controllers/push-notifications/dto/responsePushNotificationDto.dto";
import { updateSchedulePushNotification } from "src/controllers/push-notifications/dto/updateSchedulePushNotification.dto";
import { ScheduledPushNotification } from "src/models/scheduled_push_notification.entity";
import { SharedService } from "src/modules/shared/shared.service";
import { Repository } from "typeorm";

@Injectable()
export class ScheduledPushNotificationRepository {

  constructor(
    @Inject("SCHEDULED_PUSH_NOTIFICATION_REPOSITORY")
    private scheduledPushNotificationRepository: Repository<ScheduledPushNotification>,
    private sharedService: SharedService
  ) {}

  async create(request: createScheduleDto): Promise<any> {
    const pushNotification = this.scheduledPushNotificationRepository.create(request)
    await this.scheduledPushNotificationRepository.save(pushNotification)

    return pushNotification
  }

  async updateNotification(id: number, updateData: updateSchedulePushNotification): Promise<ScheduledPushNotification> {
    const notification = await this.scheduledPushNotificationRepository.findOne(id);
    if (!notification) {
      throw new Error('Notification not found');
    }

    Object.assign(notification, updateData);
    await this.scheduledPushNotificationRepository.save(notification);

    return notification;
  }

  async getAll( page: string, per_page: string  ): Promise<any> {

    const offset = (parseInt(page) - 1) * parseInt(per_page);
    const query = await this.scheduledPushNotificationRepository.createQueryBuilder('t')
        // .where('t.name LIKE :searchTerm', { searchTerm: `%${search}%` })
        // .orWhere('t.description LIKE :searchTerm', { searchTerm: `%${search}%` })
        // .orderBy(`t.${order_by}`, order_direction)
        .skip(offset)
        .take(parseInt(per_page))
        .getMany()

    // return query;

    const data = plainToClass(responsePushNotificationDto, query, { excludeExtraneousValues: true });
    const response = await this.sharedService.formatPagination(page, per_page, data, this.scheduledPushNotificationRepository)
    return response
  }


  async getAllPending(): Promise<ScheduledPushNotification[]> {
    const query = await this.scheduledPushNotificationRepository.createQueryBuilder('t')
      .where('t.date < :currentDate AND t.sent = :sent', { currentDate: new Date().toISOString(), sent: false })
      .getMany();

    return query;
  }

  async delete(id: number): Promise<any> {

    const notification = await this.scheduledPushNotificationRepository.findOne(id);
    if (!notification) {
      throw new NotFoundException('Notification not found');
    }

    if (notification.sent) {
      throw new NotAcceptableException('Notification already sent');
    }

    await this.scheduledPushNotificationRepository.delete(id);
    return { statusCode: 200, message: 'Notification deleted' }

  }
}
