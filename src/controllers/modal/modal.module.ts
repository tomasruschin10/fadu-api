import { Module } from '@nestjs/common';
import { ModalController } from './modal.controller';
import { ModalService } from './modal.service';
import { ModalRepository } from '../../modules/database/repositories/modalRepository.service';
import { UserModalInteractionRepository } from '../../modules/database/repositories/userModalInteractionRepository.service';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PassportModule } from '@nestjs/passport';
import { FirestorageService } from '../firestorage/firestorage.service';

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [ModalController],
  providers: [ModalService, FirestorageService],
})
export class ModalModule {}