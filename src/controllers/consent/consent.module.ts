import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { NewsletterModule } from 'src/controllers/newsletter/newsletter.module';
import { ConsentService } from './consent.service';
import { ConsentController } from './consent.controller';

@Module({
  imports: [SharedModule, NewsletterModule],
  controllers: [ConsentController],
  providers: [ConsentService],
})
export class ConsentModule {}
