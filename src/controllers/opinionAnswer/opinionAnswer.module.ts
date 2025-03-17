import { Module } from '@nestjs/common';
import { OpinionAnswerService } from './opinionAnswer.service';
import { PassportModule } from '@nestjs/passport';
import {OpinionAnswerController} from "./opinionAnswer.controller";
import { SharedModule } from 'src/modules/shared/shared.module';
import { EmailService } from '../email/email.service';

@Module({
    controllers: [OpinionAnswerController],
    imports: [PassportModule,
         SharedModule],
    providers: [OpinionAnswerService, EmailService]
})
export class OpinionAnswerModule {}
