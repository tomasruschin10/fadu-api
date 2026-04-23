import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubjectService } from './subject.service';
import { PassportModule } from '@nestjs/passport';
import {SubjectController} from "./subject.controller";
import { SharedModule } from 'src/modules/shared/shared.module';
import { UserRole } from 'src/models/userRole.entity';
import { AdminGuard } from '../auth/admin.guard';

@Module({
    controllers: [SubjectController],
    imports: [PassportModule, SharedModule, TypeOrmModule.forFeature([UserRole])],
    providers: [SubjectService, AdminGuard],
})
export class SubjectModule {}
