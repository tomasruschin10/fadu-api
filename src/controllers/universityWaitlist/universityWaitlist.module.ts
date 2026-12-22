import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { SharedModule } from "src/modules/shared/shared.module";

import { UniversityWaitlistController } from "./universityWaitlist.controller";
import { EmailService } from "../email/email.service";

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [UniversityWaitlistController],
  providers: [EmailService],
})
export class UniversityWaitlistModule {}
