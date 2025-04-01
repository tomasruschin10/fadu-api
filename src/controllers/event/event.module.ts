import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { PassportModule } from '@nestjs/passport';
import { EventsController } from './event.controller';
import { EventsService } from './event.service';

@Module({
  controllers: [EventsController],
  imports: [PassportModule, SharedModule],
  providers: [EventsService],
})
export class EventsModule {}
