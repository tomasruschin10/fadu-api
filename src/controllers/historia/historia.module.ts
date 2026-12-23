import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { SharedModule } from "src/modules/shared/shared.module";

import { HistoriaController } from "./historia.controller";
import { EmailService } from "../email/email.service";

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [HistoriaController],
  providers: [EmailService],
})
export class HistoriaModule {}
