import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { ChairSuggestionController } from "./chair-suggestion.controller";
import { ChairSuggestionService } from "./chair-suggestion.service";
import { SharedModule } from "src/modules/shared/shared.module";
import { AdminGuard } from "../auth/admin.guard";

@Module({
  controllers: [ChairSuggestionController],
  imports: [PassportModule, SharedModule],
  providers: [ChairSuggestionService, AdminGuard],
})
export class ChairSuggestionModule {}
