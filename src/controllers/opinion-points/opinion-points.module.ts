import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { OpinionController } from '../opinion/opinion.controller';
import { OpinionService } from '../opinion/opinion.service';
import { OpinionPointsController } from './opinion-points.controller';
import { OpinionPointsService } from './opinion-points.service';

@Module({
  controllers: [OpinionPointsController],
  providers: [OpinionPointsService],
  imports: [SharedModule]
})
export class OpinionPointsModule {}
