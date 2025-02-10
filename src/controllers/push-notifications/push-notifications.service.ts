import { Injectable } from '@nestjs/common';
import * as OneSignal from '@onesignal/node-onesignal';
import * as config from "config";
import { ScheduledPushNotificationRepository } from 'src/modules/database/repositories/pushNotificationsRepository.service';
import { createScheduleDto } from './dto/createScheduleDto.dto';
import { oneSignalContentType } from './types/onesignalContentType';

@Injectable()
export class PushNotificationsService {
  private client: any;
  private restApiKey: string;
  private appId: string;

  constructor(private scheduledPushNotificationRepository: ScheduledPushNotificationRepository) {
    this.restApiKey = config.get("oneSignal.restApiKey");
    this.appId = config.get("oneSignal.appId");
    this.client = this.getClient();
  }

  private getClient(): any {
    const configuration = OneSignal.createConfiguration({
      restApiKey: this.restApiKey
    });
    const client = new OneSignal.DefaultApi(configuration);

    return client;
  }

  async getAll( page: string, per_page: string ) {
    return await this.scheduledPushNotificationRepository.getAll(page, per_page);
  }

  async sendMessage(
    name: string,
    contents: oneSignalContentType,
    headings: oneSignalContentType,
    segments: string[] = []
  ) {
    const notification = new OneSignal.Notification();
    notification.app_id = this.appId

    notification.included_segments = segments;
    // notification.included_segments = segments.concat(['Subscribed Users', 'Total Subscriptions'])

    notification.name = name;
    notification.contents = contents;

    // required for Huawei
    notification.headings = headings;

    const { id } = await this.client.createNotification(notification);
    const response = await this.client.getNotification(this.appId, id);

    return response;
  }

  async scheduled(data: createScheduleDto) {

    if (!data.date) {
      await this.sendMessage(data.title, {en: data.description}, {en: data.title}, ['Total Subscriptions']);
      data.date = new Date().toISOString();
      data.sent = true;
    }

    return await this.scheduledPushNotificationRepository.create(data);
  }

  async sendAllPendingNotification() {
    const pendingNotifications = await this.scheduledPushNotificationRepository.getAllPending();

    const promises = pendingNotifications.map(async (notification) => {
      await this.sendMessage(notification.title, {en: notification.description}, {en: notification.title}, ['Total Subscriptions']);
      notification.sent = true;
      await this.scheduledPushNotificationRepository.updateNotification(notification.id, notification);
    })

    await Promise.all(promises);
  }

  async delete(id: number) {
    return await this.scheduledPushNotificationRepository.delete(id);
  }

}
