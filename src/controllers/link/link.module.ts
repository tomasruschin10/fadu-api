import { Module } from "@nestjs/common";

import { LinkController } from "./link.controller";
import { WellKnownController } from "./well-known.controller";

@Module({
  controllers: [LinkController, WellKnownController],
})
export class LinkModule {}
