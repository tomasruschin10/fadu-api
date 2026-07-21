import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { AutomatedCampaignsService } from './automated-campaigns.service';

@Injectable()
export class AutomatedCampaignsCronService {
  private readonly logger = new Logger(AutomatedCampaignsCronService.name);

  constructor(private readonly service: AutomatedCampaignsService) {}

  // Runs daily at 09:00 UTC (after the email-queue cron at 08:00)
  @Cron('0 9 * * *')
  async runDailyCron() {
    this.logger.log('Automated campaigns cron: starting');
    try {
      await this.service.runDailyCron();
      this.logger.log('Automated campaigns cron: done');
    } catch (e: any) {
      this.logger.error(`Automated campaigns cron failed: ${e?.message}`);
    }
  }
}
