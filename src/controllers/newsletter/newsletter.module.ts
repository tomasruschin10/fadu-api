import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { Connection } from "typeorm";

import { SharedModule } from "src/modules/shared/shared.module";
import { AiModule } from "src/controllers/ai/ai.module";
import { NewsletterLog } from "src/models/newsletter-log.entity";
import { NewsletterUnsubscribed } from "src/models/newsletter-unsubscribed.entity";

import { NewsletterService } from "./newsletter.service";
import { NewsletterCronService } from "./newsletter.cron";
import { NewsletterController } from "./newsletter.controller";

@Module({
  imports: [PassportModule, SharedModule, AiModule],
  controllers: [NewsletterController],
  providers: [
    NewsletterService,
    NewsletterCronService,
    {
      provide: "NEWSLETTER_LOG_REPOSITORY",
      useFactory: (connection: Connection) =>
        connection.getRepository(NewsletterLog),
      inject: ["DbConnectionToken"],
    },
    {
      provide: "NEWSLETTER_UNSUBSCRIBED_REPOSITORY",
      useFactory: (connection: Connection) =>
        connection.getRepository(NewsletterUnsubscribed),
      inject: ["DbConnectionToken"],
    },
  ],
})
export class NewsletterModule {}
