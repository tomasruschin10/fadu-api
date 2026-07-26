import { Module } from '@nestjs/common';
import { UserSubjectService } from './userSubject.service';
import { PassportModule } from '@nestjs/passport';
import {UserSubjectController} from "./userSubject.controller";
import { SharedModule } from 'src/modules/shared/shared.module';
import { UserActionService } from '../userAction/userAction.service';
import { StudyGroupsService } from '../study-groups/study-groups.service';

@Module({
    controllers: [UserSubjectController],
    imports: [PassportModule, SharedModule],
    providers: [UserSubjectService, UserActionService, StudyGroupsService],
})
export class UserSubjectModule {}
