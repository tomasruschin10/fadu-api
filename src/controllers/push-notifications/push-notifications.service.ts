import { Injectable } from '@nestjs/common';
import * as OneSignal from '@onesignal/node-onesignal';
import * as config from "config";
import { oneSignalContentType } from './types/onesignalContentType';

@Injectable()
export class PushNotificationsService {
  private client: any;
  private restApiKey: string;
  private appId: string;

  constructor(  ) {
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

  async sendMessage(
    name: string,
    contents: oneSignalContentType,
    headings: oneSignalContentType,
    segments: string[] = []
  ) {
    const notification = new OneSignal.Notification();
    notification.app_id = this.appId

    notification.included_segments = segments.concat(['Subscribed Users', 'Total Subscriptions'])

    notification.name = name;
    notification.contents = contents;

    // required for Huawei
    notification.headings = headings;

    const { id } = await this.client.createNotification(notification);
    const response = await this.client.getNotification(this.appId, id);

    return response;
  }

}
