import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OpinionService } from './opinion.service';
import { PassportModule } from '@nestjs/passport';
import { OpinionController } from "./opinion.controller";
import { SharedModule } from 'src/modules/shared/shared.module';
import { FirestorageService } from '../firestorage/firestorage.service';
import { EmailService } from '../email/email.service';
import { UserActionService } from '../userAction/userAction.service';
import { NotificationModule } from '../notifications/notification.module';
import { Opinion } from 'src/models/opinion.entity';
import { UserRole } from 'src/models/userRole.entity';
import { AdminGuard } from '../auth/admin.guard';

@Module({
    controllers: [OpinionController],
    imports: [PassportModule, SharedModule, NotificationModule, TypeOrmModule.forFeature([Opinion, UserRole])],
    providers: [OpinionService, FirestorageService, EmailService, UserActionService, AdminGuard],
})
export class OpinionModule {}
