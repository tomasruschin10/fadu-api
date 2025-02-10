import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, UseGuards, Request } from '@nestjs/common';

import { ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { plainToClass } from 'class-transformer';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { PushNotificationsService } from '../push-notifications/push-notifications.service';
import { createScheduleDto } from './dto/createScheduleDto.dto';

@ApiTags('Push Notifications')
@UseGuards(JwtAuthGuard)
@Controller('push-notifications')
export class PushNotificationsController {

    constructor(private pushNotificationsService: PushNotificationsService) {}

    @Get('')
    async get(
      @Query('page') page: string = "1",
      @Query('per_page') per_page: string = "10",
    ) {
      return await this.pushNotificationsService.getAll(page, per_page);
    }

    @Post('scheduled')
    // @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    // @ApiResponse({status: 404, description: 'Record not found'})
    // @ApiResponse({status: 200, description: 'Correct', type: rewardCreateDto})
    async postPushNotification(@Body() body: createScheduleDto) {
      return await this.pushNotificationsService.scheduled(body);
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
      return await this.pushNotificationsService.delete(+id);
    }
}
