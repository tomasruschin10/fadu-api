import { Module } from '@nestjs/common';
import { UserInteractionsController } from './user-interactions.controller';
import { UserInteractionService } from './user-interactions.service';
import { UserInteractionRepository } from '../../modules/database/repositories/userInteraction.repository';
import { PassportModule } from '@nestjs/passport';
import { SharedModule } from 'src/modules/shared/shared.module';

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [UserInteractionsController],
  providers: [UserInteractionService],
})
export class UserInteractionsModule {}