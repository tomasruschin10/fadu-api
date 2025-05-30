import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PromotionController } from './promotion.controller';
import { PromotionService } from './promotion.service';
import { PassportModule } from '@nestjs/passport';

@Module({
  controllers: [PromotionController],
  providers: [PromotionService],
  imports: [SharedModule, PassportModule]
})
export class PromotionsModule {}
