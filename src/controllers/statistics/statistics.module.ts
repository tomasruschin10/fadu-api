import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StatisticsController } from './statistics.controller';
import { StatisticsService } from './statistics.service';
import { Opinion } from '../../models/opinion.entity';
import { Offer } from '../../models/offer.entity';
import { User } from '../../models/user.entity';
import { Advertisement } from '@/models/advertisement.entity';
import { Activity } from '../../models/activity.entity';
import { UserSubject } from '../../models/userSubject.entity';
import { Resource } from '../../models/resource.entity';
import { Career } from '../../models/career.entity';
import { Faculty } from '../../models/faculty.entity';
import { Subject } from '../../models/subject.entity';
import { PaidBanner } from '@/models/paidBanner.entity';
import { UserInteraction } from '../../models/userInteraction.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Opinion,
      Offer,
      User,
      Advertisement,
      Activity,
      UserSubject,
      Resource,
      Career,
      Faculty,
      Subject,
      PaidBanner,
      UserInteraction,
    ]),
  ],
  controllers: [StatisticsController],
  providers: [StatisticsService],
})
export class StatisticsModule {}
