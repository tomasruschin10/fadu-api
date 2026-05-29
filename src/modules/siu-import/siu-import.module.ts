import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { SharedModule } from 'src/modules/shared/shared.module';
import { SiuImportController } from './siu-import.controller';
import { SiuImportService } from './siu-import.service';
import { SiuImportUsageService } from './siu-import-usage.service';

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [SiuImportController],
  providers: [SiuImportService, SiuImportUsageService],
})
export class SiuImportModule {}
