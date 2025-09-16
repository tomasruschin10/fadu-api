import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PassportModule } from '@nestjs/passport';
import { FirestorageService } from '../firestorage/firestorage.service';
import { UserActionService } from '../userAction/userAction.service';
import { PaidBannerService } from './paidBanner.service';
import { PaidBannerController } from './paidBanner.controller';

@Module({
  controllers: [PaidBannerController],
  imports: [PassportModule, SharedModule],
  providers: [PaidBannerService, FirestorageService, UserActionService],
})
export class PaidBannerModule {}