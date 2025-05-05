import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PassportModule } from '@nestjs/passport';
import { ThreadController } from './thread.controller';
import { ThreadService } from './thread.service';
import { FirestorageService } from '../firestorage/firestorage.service';

@Module({
  controllers: [ThreadController],
  imports: [PassportModule, SharedModule],
  providers: [ThreadService, FirestorageService],
})
export class ThreadsModule {}
