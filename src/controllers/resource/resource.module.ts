import { Module } from '@nestjs/common';
import { ResourceService } from './resource.service';
import { PassportModule } from '@nestjs/passport';
import {ResourceController} from "./resource.controller";
import { SharedModule } from 'src/modules/shared/shared.module';
import { FirestorageService } from '../firestorage/firestorage.service';
import { NotificationModule } from '../notifications/notification.module';
import { UserActionService } from '../userAction/userAction.service';

@Module({
    controllers: [ResourceController],
    imports: [PassportModule, SharedModule, NotificationModule],
    providers: [ResourceService, FirestorageService, UserActionService],
})
export class ResourceModule {}
