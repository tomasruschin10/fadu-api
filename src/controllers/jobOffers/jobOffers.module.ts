import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { SharedModule } from "src/modules/shared/shared.module";

import { JobOffersController } from "./jobOffers.controller";
import { JobScraperService } from "./job-scraper.service";
import { NotificationModule } from "../notifications/notification.module";

@Module({
  imports: [PassportModule, SharedModule, NotificationModule],
  controllers: [JobOffersController],
  providers: [JobScraperService],
  exports: [JobScraperService],
})
export class JobOffersModule {}
