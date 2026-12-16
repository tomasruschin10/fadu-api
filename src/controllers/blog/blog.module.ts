import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { SharedModule } from "src/modules/shared/shared.module";

import { BlogController } from "./blog.controller";
import { AdminBlogController } from "./admin-blog.controller";
import { BlogService } from "./blog.service";
import { UbaScraperService } from "./uba-scraper.service";
import { BlogAutopilotService } from "./blog-autopilot.service";
import { AiService } from "../ai/ai.service";

@Module({
  imports: [PassportModule, SharedModule],
  controllers: [BlogController, AdminBlogController],
  providers: [BlogService, UbaScraperService, BlogAutopilotService, AiService],
})
export class BlogModule {}
