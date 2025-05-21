import { Module } from '@nestjs/common';
import { UserModalInteractionController } from './user-modal-interaction.controller';
import { UserModalInteractionService } from './user-modal-interaction.service';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PassportModule } from '@nestjs/passport';

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [UserModalInteractionController],
  providers: [UserModalInteractionService],
})
export class UserModalInteractionModule {}