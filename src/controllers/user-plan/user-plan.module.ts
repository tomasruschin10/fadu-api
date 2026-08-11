import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { SharedModule } from 'src/modules/shared/shared.module';
import { UserPlanController } from './user-plan.controller';
import { UserPlanService } from './user-plan.service';

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [UserPlanController],
  providers: [UserPlanService],
})
export class UserPlanModule {}
