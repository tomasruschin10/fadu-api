import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { AcademicEventController } from "./academicEvent.controller";
import { AcademicEventService } from "./academicEvent.service";
import { SharedModule } from "src/modules/shared/shared.module";

@Module({
  controllers: [AcademicEventController],
  imports: [PassportModule, SharedModule],
  providers: [AcademicEventService],
})
export class AcademicEventModule {}
