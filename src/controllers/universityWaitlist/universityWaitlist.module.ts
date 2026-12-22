import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { SharedModule } from "src/modules/shared/shared.module";

import { UniversityWaitlistController } from "./universityWaitlist.controller";

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [UniversityWaitlistController],
})
export class UniversityWaitlistModule {}
