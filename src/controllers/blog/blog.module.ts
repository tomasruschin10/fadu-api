import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { SharedModule } from "src/modules/shared/shared.module";

import { BlogController } from "./blog.controller";
import { BlogService } from "./blog.service";
import { AiService } from "../ai/ai.service";

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [BlogController],
  providers: [BlogService, AiService],
})
export class BlogModule {}
