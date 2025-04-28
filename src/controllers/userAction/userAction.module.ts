import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { SharedModule } from 'src/modules/shared/shared.module';
import { UserActionController } from './userAction.controller';
import { UserActionService } from './userAction.service';
import { UserService } from '../user/user.service';
import { ActionService } from '../action/action.service';

@Module({
    controllers: [UserActionController],
    imports: [PassportModule,
         SharedModule],
    providers: [UserActionService, UserService, ActionService],
})
export class UserActionModule {}