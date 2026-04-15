import { forwardRef, Module } from '@nestjs/common';
import { OfferService } from './offer.service';
import { PassportModule } from '@nestjs/passport';
import { OfferController } from "./offer.controller";
import { SharedModule } from 'src/modules/shared/shared.module';
import { FirestorageService } from '../firestorage/firestorage.service';
import { UserActionModule } from '../userAction/userAction.module';
import { UserModule } from '../user/user.module';
import { UserActionService } from '../userAction/userAction.service';
import { ActionService } from '../action/action.service';
import { NotificationModule } from '../notifications/notification.module';

@Module({
    controllers: [OfferController],
    imports: [
        PassportModule,
        SharedModule,
        NotificationModule,
    ],
    providers: [OfferService, FirestorageService, UserActionService],
})
export class OfferModule {}
