import { Body, Controller, Post, Req, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { JwtAuthGuard } from 'src/controllers/auth/jwt-auth.guard';
import { AdminGuard } from 'src/controllers/auth/admin.guard';
import { AudiencesService } from './audiences.service';
import { AudienceFiltersDto } from './dto/audience-filters.dto';
import { SendPushDto } from './dto/send-push.dto';
import { SendEmailDto } from './dto/send-email.dto';

@UseGuards(JwtAuthGuard, AdminGuard)
@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))
@Controller('audiences')
export class AudiencesController {
  constructor(private readonly audiencesService: AudiencesService) {}

  @Post('preview')
  async preview(@Body() dto: AudienceFiltersDto) {
    return this.audiencesService.previewAudience(dto);
  }

  @Post('push/send')
  async sendPush(@Body() dto: SendPushDto, @Req() req: any) {
    return this.audiencesService.sendPush(dto, req.user?.userId);
  }

  @Post('email/send')
  async sendEmail(@Body() dto: SendEmailDto, @Req() req: any) {
    return this.audiencesService.sendEmail(dto, req.user?.userId);
  }

  @Post('email/queue/purge')
  async purgeEmailQueue() {
    return this.audiencesService.purgeEmailQueue();
  }
}
