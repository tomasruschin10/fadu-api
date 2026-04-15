import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { UserEventController } from "./userEvent.controller";
import { UserEventService } from "./userEvent.service";
import { SharedModule } from "src/modules/shared/shared.module";

@Module({
  controllers: [UserEventController],
  imports: [PassportModule, SharedModule],
  providers: [UserEventService],
})
export class UserEventModule {}
