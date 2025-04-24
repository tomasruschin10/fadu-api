import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { SharedModule } from 'src/modules/shared/shared.module';
import { FirestorageService } from '../firestorage/firestorage.service';
import { ActionTypeController } from './actionType.controller';
import { ActionTypeService } from './actionType.service';

@Module({
    controllers: [ActionTypeController],
    imports: [PassportModule,
         SharedModule],
    providers: [ActionTypeService],
})
export class ActionTypeModule {}