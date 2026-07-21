import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SharedModule } from 'src/modules/shared/shared.module';
import { NewsletterModule } from 'src/controllers/newsletter/newsletter.module';
import { AudienceCampaign } from 'src/models/audience-campaign.entity';
import { EmailQueue } from 'src/models/email-queue.entity';
import { UserRole } from 'src/models/userRole.entity';

import { AudiencesService } from './audiences.service';
import { AudiencesController } from './audiences.controller';
import { AudiencesCronService } from './audiences.cron';

@Module({
  imports: [
    PassportModule,
    SharedModule,
    NewsletterModule,
    TypeOrmModule.forFeature([AudienceCampaign, EmailQueue, UserRole]),
  ],
  controllers: [AudiencesController],
  providers: [AudiencesService, AudiencesCronService],
})
export class AudiencesModule {}
