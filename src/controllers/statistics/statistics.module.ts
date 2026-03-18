import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StatisticsController } from './statistics.controller';
import { StatisticsService } from './statistics.service';
import { Opinion } from '../../models/opinion.entity';
import { Offer } from '../../models/offer.entity';
import { Promotion } from '../../models/promotion.entity';
import { User } from '../../models/user.entity';
import { Advertisement } from '@/models/advertisement.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Opinion, Offer, Promotion, User, Advertisement])],
  controllers: [StatisticsController],
  providers: [StatisticsService],
})
export class StatisticsModule {}
