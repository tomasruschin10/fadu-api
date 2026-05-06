import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { AiController } from "./ai.controller";
import { AiService } from "./ai.service";
import { AiSummaryCronService } from "./ai-summary-cron.service";
import { SharedModule } from "src/modules/shared/shared.module";

@Module({
  controllers: [AiController],
  imports: [PassportModule, SharedModule],
  providers: [AiService, AiSummaryCronService],
  exports: [AiService, AiSummaryCronService],
})
export class AiModule {}
