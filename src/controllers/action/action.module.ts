import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { SharedModule } from 'src/modules/shared/shared.module';
import { ActionController } from './action.controller';
import { ActionService } from './action.service';

@Module({
    controllers: [ActionController],
    imports: [PassportModule,
         SharedModule],
    providers: [ActionService],
})
export class ActionModule {}