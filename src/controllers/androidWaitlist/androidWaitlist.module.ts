import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { SharedModule } from "src/modules/shared/shared.module";

import { AndroidWaitlistController } from "./androidWaitlist.controller";

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [AndroidWaitlistController],
})
export class AndroidWaitlistModule {}
