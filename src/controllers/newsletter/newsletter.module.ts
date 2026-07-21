import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";

import { SharedModule } from "src/modules/shared/shared.module";
import { AiModule } from "src/controllers/ai/ai.module";

import { NewsletterService } from "./newsletter.service";
import { NewsletterCronService } from "./newsletter.cron";
import { NewsletterController } from "./newsletter.controller";

// NEWSLETTER_LOG_REPOSITORY and NEWSLETTER_UNSUBSCRIBED_REPOSITORY are
// already provided and exported by SharedModule (via databaseProviders).
// No need to redefine them here — doing so would require DbConnectionToken
// which SharedModule does not re-export.
@Module({
  imports: [PassportModule, SharedModule, AiModule],
  controllers: [NewsletterController],
  providers: [NewsletterService, NewsletterCronService],
  exports: [NewsletterService],
})
export class NewsletterModule {}
