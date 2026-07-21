import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SharedModule } from 'src/modules/shared/shared.module';
import { NewsletterModule } from 'src/controllers/newsletter/newsletter.module';
import { AutomatedCampaign } from 'src/models/automated-campaign.entity';
import { CampaignSend } from 'src/models/campaign-send.entity';
import { AudienceCampaign } from 'src/models/audience-campaign.entity';
import { UserRole } from 'src/models/userRole.entity';

import { AutomatedCampaignsService } from './automated-campaigns.service';
import { AutomatedCampaignsCronService } from './automated-campaigns.cron';
import { AutomatedCampaignsController } from './automated-campaigns.controller';

@Module({
  imports: [
    PassportModule,
    SharedModule,
    NewsletterModule,
    TypeOrmModule.forFeature([AutomatedCampaign, CampaignSend, AudienceCampaign, UserRole]),
  ],
  controllers: [AutomatedCampaignsController],
  providers: [AutomatedCampaignsService, AutomatedCampaignsCronService],
})
export class AutomatedCampaignsModule {}
