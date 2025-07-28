import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PassportModule } from '@nestjs/passport';
import { FirestorageService } from '../firestorage/firestorage.service';
import { FacultyController } from './faculty.controller';
import { FacultyService } from './faculty.service';

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [FacultyController],
  providers: [FacultyService, FirestorageService],
})
export class FacultyModule {}