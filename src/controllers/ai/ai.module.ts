import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { ThrottlerModule } from "@nestjs/throttler";
import { AiController } from "./ai.controller";
import { AiService } from "./ai.service";
import { AiSummaryCronService } from "./ai-summary-cron.service";
import { SharedModule } from "src/modules/shared/shared.module";

@Module({
  controllers: [AiController],
  imports: [
    PassportModule,
    SharedModule,
    ThrottlerModule.forRoot({ ttl: 86400, limit: 5 }),
  ],
  providers: [AiService, AiSummaryCronService],
  exports: [AiService, AiSummaryCronService],
})
export class AiModule {}
