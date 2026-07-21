import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { AudiencesService } from './audiences.service';

@Injectable()
export class AudiencesCronService {
  private readonly logger = new Logger(AudiencesCronService.name);

  constructor(private readonly audiencesService: AudiencesService) {}

  // Runs every day at 08:00 AM UTC
  @Cron('0 8 * * *')
  async processEmailQueue() {
    this.logger.log('Email queue cron: starting');
    try {
      await this.audiencesService.processEmailQueue();
      this.logger.log('Email queue cron: done');
    } catch (e: any) {
      this.logger.error(`Email queue cron failed: ${e?.message}`);
    }
  }
}
