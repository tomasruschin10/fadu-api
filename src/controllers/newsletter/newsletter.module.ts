import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { SharedModule } from "src/modules/shared/shared.module";

import { NewsletterController } from "./newsletter.controller";

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [NewsletterController],
})
export class NewsletterModule {}
