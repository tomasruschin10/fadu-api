import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SharedModule } from 'src/modules/shared/shared.module';
import { NewsletterModule } from 'src/controllers/newsletter/newsletter.module';
import { UserRole } from 'src/models/userRole.entity';
import { AdminGuard } from 'src/controllers/auth/admin.guard';
import { ConsentService } from './consent.service';
import { ConsentController } from './consent.controller';

@Module({
  imports: [
    PassportModule,
    SharedModule,
    NewsletterModule,
    TypeOrmModule.forFeature([UserRole]),
  ],
  controllers: [ConsentController],
  providers: [ConsentService, AdminGuard],
})
export class ConsentModule {}
