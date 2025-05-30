import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PromotionController } from './promotion.controller';
import { PromotionService } from './promotion.service';
import { PassportModule } from '@nestjs/passport';
import { FirestorageService } from '../firestorage/firestorage.service';

@Module({
  controllers: [PromotionController],
  providers: [PromotionService, FirestorageService],
  imports: [SharedModule, PassportModule]
})
export class PromotionsModule {}
