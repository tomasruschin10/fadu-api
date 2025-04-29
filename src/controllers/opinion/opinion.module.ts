import { Module } from '@nestjs/common';
import { OpinionService } from './opinion.service';
import { PassportModule } from '@nestjs/passport';
import { OpinionController } from "./opinion.controller";
import { SharedModule } from 'src/modules/shared/shared.module';
import { FirestorageService } from '../firestorage/firestorage.service';
import { EmailService } from '../email/email.service';
import { UserActionService } from '../userAction/userAction.service';
import { UserService } from '../user/user.service';
import { ActionService } from '../action/action.service';

@Module({
    controllers: [OpinionController],
    imports: [PassportModule,
         SharedModule],
    providers: [OpinionService, FirestorageService, EmailService, UserActionService, UserService, ActionService],
})
export class OpinionModule {}
