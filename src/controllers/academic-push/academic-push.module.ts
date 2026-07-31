import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';

import { AcademicEvent } from 'src/models/academicEvent.entity';
import { NotificationLog } from 'src/models/notificationLog.entity';
import { UserRole } from 'src/models/userRole.entity';

import { AcademicPushService } from './academic-push.service';
import { AcademicPushController } from './academic-push.controller';

@Module({
  imports: [
    PassportModule,
    TypeOrmModule.forFeature([AcademicEvent, NotificationLog, UserRole]),
  ],
  controllers: [AcademicPushController],
  providers: [AcademicPushService],
})
export class AcademicPushModule {}
