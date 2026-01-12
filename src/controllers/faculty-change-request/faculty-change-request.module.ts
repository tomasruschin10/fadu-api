import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { SharedModule } from '@/modules/shared/shared.module';
import { FacultyChangeRequestController } from './faculty-change-request.controller';
import { FacultyChangeRequestService } from './faculty-change-request.service';

@Module({
  controllers: [FacultyChangeRequestController],
  imports: [PassportModule, SharedModule],
  providers: [FacultyChangeRequestService]
})
export class FacultyChangeRequestModule {}