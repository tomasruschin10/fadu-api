import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StatisticsController } from './statistics.controller';
import { StatisticsService } from './statistics.service';
import { Opinion } from '../../models/opinion.entity';
import { Offer } from '../../models/offer.entity';
import { Promotion } from '../../models/promotion.entity';
import { User } from '../../models/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Opinion, Offer, Promotion, User])],
  controllers: [StatisticsController],
  providers: [StatisticsService],
})
export class StatisticsModule {}
