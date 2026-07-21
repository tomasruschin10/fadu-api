import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SharedModule } from 'src/modules/shared/shared.module';
import { NewsletterModule } from 'src/controllers/newsletter/newsletter.module';
import { UserRole } from 'src/models/userRole.entity';
import { ConsentService } from './consent.service';
import { ConsentController } from './consent.controller';

@Module({
  imports: [SharedModule, NewsletterModule, TypeOrmModule.forFeature([UserRole])],
  controllers: [ConsentController],
  providers: [ConsentService],
})
export class ConsentModule {}
