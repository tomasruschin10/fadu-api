import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { SharedModule } from 'src/modules/shared/shared.module';
import { FirestorageService } from '../firestorage/firestorage.service';
import { SeederController } from './seeder.controller';
import { SeederService } from './seeder.service';

@Module({
    controllers: [SeederController],
    imports: [SharedModule],
    providers: [SeederService],
})
export class SeederModule {}