import { Module } from '@nestjs/common';
import { ModalController } from './modal.controller';
import { ModalService } from './modal.service';
import { ModalRepository } from '../../modules/database/repositories/modalRepository.service';
import { UserModalInteractionRepository } from '../../modules/database/repositories/userModalInteractionRepository.service';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PassportModule } from '@nestjs/passport';

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [ModalController],
  providers: [ModalService],
})
export class ModalModule {}