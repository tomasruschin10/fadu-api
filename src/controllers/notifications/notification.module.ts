import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { SharedModule } from "src/modules/shared/shared.module";

import { NotificationController } from "./notification.controller";
import { NotificationService } from "./notification.service";
import { NotificationCronService } from "./notification-cron.service";

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [NotificationController],
  providers: [NotificationService, NotificationCronService],
  exports: [NotificationService],
})
export class NotificationModule {}
