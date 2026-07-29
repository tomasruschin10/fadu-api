import { Module } from '@nestjs/common';
import { UserSubjectService } from './userSubject.service';
import { PassportModule } from '@nestjs/passport';
import {UserSubjectController} from "./userSubject.controller";
import { SharedModule } from 'src/modules/shared/shared.module';
import { UserActionService } from '../userAction/userAction.service';
import { StudyGroupsModule } from '../study-groups/study-groups.module';

@Module({
    controllers: [UserSubjectController],
    imports: [PassportModule, SharedModule, StudyGroupsModule],
    providers: [UserSubjectService, UserActionService],
})
export class UserSubjectModule {}
