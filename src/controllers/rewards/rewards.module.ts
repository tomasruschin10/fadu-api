import { Module } from '@nestjs/common';
import { RewardsController } from './rewards.controller';
import { RewardsService } from './rewards.service';
import { SharedModule } from 'src/modules/shared/shared.module';

@Module({
  controllers: [RewardsController],
  providers: [RewardsService],
  imports: [SharedModule]
})
export class RewardsModule {}
