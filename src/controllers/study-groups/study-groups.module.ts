import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PassportModule } from '@nestjs/passport';
import { StudyGroupsController } from './study-groups.controller';
import { StudyGroupsService } from './study-groups.service';
import { NotificationModule } from '../notifications/notification.module';

@Module({
  controllers: [StudyGroupsController],
  imports: [PassportModule, SharedModule, NotificationModule],
  providers: [StudyGroupsService],
  exports: [StudyGroupsService],
})
export class StudyGroupsModule {}
