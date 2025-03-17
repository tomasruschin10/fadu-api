import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { SharedModule } from 'src/modules/shared/shared.module';
import { EmailService } from './email.service';

@Module({
    imports: [PassportModule, SharedModule],
    providers: [EmailService],
})
export class EmailModule {}
