import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PassportModule } from "@nestjs/passport";
import { ChairSuggestionController } from "./chair-suggestion.controller";
import { ChairSuggestionService } from "./chair-suggestion.service";
import { SharedModule } from "src/modules/shared/shared.module";
import { AdminGuard } from "../auth/admin.guard";
import { UserRole } from "src/models/userRole.entity";

@Module({
  controllers: [ChairSuggestionController],
  imports: [PassportModule, SharedModule, TypeOrmModule.forFeature([UserRole])],
  providers: [ChairSuggestionService, AdminGuard],
})
export class ChairSuggestionModule {}
