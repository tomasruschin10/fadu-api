import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { SubjectCountRequirementController } from './subject-count-requirement.controller';
import { SubjectCountRequirementService } from './subject-count-requirement.service';
import { SharedModule } from 'src/modules/shared/shared.module';

@Module({
  controllers: [SubjectCountRequirementController],
  imports: [PassportModule, SharedModule],
  providers: [SubjectCountRequirementService],
})
export class SubjectCountRequirementModule {}
