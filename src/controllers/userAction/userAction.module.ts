import { Module } from '@nestjs/common';
import { SharedModule } from 'src/modules/shared/shared.module';
import { UserActionController } from './userAction.controller';
import { UserActionService } from './userAction.service';

@Module({
    controllers: [UserActionController],
    imports: [
        SharedModule,
    ],
    providers: [UserActionService],
    exports: [UserActionService]
})
export class UserActionModule {}