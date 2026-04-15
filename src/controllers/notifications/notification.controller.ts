import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { Inject } from "@nestjs/common";
import { Repository } from "typeorm";

import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { NotificationService } from "./notification.service";
import { InAppNotificationRepository } from "src/modules/database/repositories/inAppNotificationRepository.service";
import { NotificationLog } from "src/models/notificationLog.entity";
import { SendManualPushDto } from "./dto/SendManualPushDto.dto";

@ApiTags("Notifications")
@Controller()
export class NotificationController {
  constructor(
    private readonly notifications: NotificationService,
    private readonly inApp: InAppNotificationRepository,
    @Inject("NOTIFICATION_LOG_REPOSITORY")
    private readonly notifLogRepo: Repository<NotificationLog>,
  ) {}

  // -------- in-app notifications --------

  @UseGuards(JwtAuthGuard)
  @Get("in-app-notifications")
  async list(
    @Req() req: any,
    @Query("page") page = "1",
    @Query("per_page") perPage = "20",
  ) {
    const userId = req.user?.id;
    const p = Math.max(1, parseInt(page, 10) || 1);
    const pp = Math.min(100, Math.max(1, parseInt(perPage, 10) || 20));
    const { data, total } = await this.inApp.listForUser(userId, p, pp);
    return { data, total, page: p, per_page: pp };
  }

  @UseGuards(JwtAuthGuard)
  @Get("in-app-notifications/unread-count")
  async unread(@Req() req: any) {
    const userId = req.user?.id;
    const count = await this.inApp.unreadCount(userId);
    return { count };
  }

  @UseGuards(JwtAuthGuard)
  @Put("in-app-notifications/read-all")
  async readAll(@Req() req: any) {
    await this.inApp.markAllRead(req.user?.id);
    return { statusCode: 200, message: "ok" };
  }

  @UseGuards(JwtAuthGuard)
  @Put("in-app-notifications/:id/read")
  async readOne(
    @Req() req: any,
    @Param("id", ParseIntPipe) id: number,
  ) {
    await this.inApp.markRead(req.user?.id, id);
    return { statusCode: 200, message: "ok" };
  }

  // -------- manual push (dashboard) --------

  @UseGuards(JwtAuthGuard)
  @Post("notifications/send")
  async sendManual(@Body() body: SendManualPushDto) {
    let userIds: number[] = [];
    if (body.audience_type === "all") {
      userIds = await this.notifications.getAllActiveUserIds();
    } else if (body.audience_type === "faculty") {
      if (!body.audience_id)
        throw new BadRequestException("audience_id required for faculty");
      userIds = await this.notifications.getUsersInFaculty(body.audience_id);
    } else if (body.audience_type === "career") {
      if (!body.audience_id)
        throw new BadRequestException("audience_id required for career");
      userIds = await this.notifications.getUsersInCareer(body.audience_id);
    }

    const result = await this.notifications.sendMany(
      userIds,
      body.title,
      body.body,
      "manual",
      null,
      "force_push",
    );
    return {
      statusCode: 200,
      audience_size: userIds.length,
      pushed: result.pushed,
      in_app: result.inApp,
    };
  }

  // -------- manual push history --------

  @UseGuards(JwtAuthGuard)
  @Get("notifications/manual-history")
  async manualHistory(
    @Query("page") page = "1",
    @Query("per_page") perPage = "20",
  ) {
    const p = Math.max(1, parseInt(page, 10) || 1);
    const pp = Math.min(100, Math.max(1, parseInt(perPage, 10) || 20));
    const qb = this.notifLogRepo
      .createQueryBuilder("nl")
      .where("nl.type = :type", { type: "manual" })
      .orderBy("nl.sent_at", "DESC")
      .skip((p - 1) * pp)
      .take(pp);
    const [data, total] = await qb.getManyAndCount();
    return { data, total, page: p, per_page: pp };
  }
}
