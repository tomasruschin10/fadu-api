import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Req,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiQuery, ApiResponse } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { ChairSuggestionService } from "./chair-suggestion.service";

@ApiTags("ChairSuggestion")
@Controller("chair-suggestion")
export class ChairSuggestionController {
  constructor(private readonly service: ChairSuggestionService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  @ApiResponse({ status: 201, description: "Create chair suggestion" })
  async create(
    @Req() req: any,
    @Body() body: { subject_id: number; name: string },
  ) {
    const userId = req.user?.userId ?? req.user?.id;
    return this.service.create(userId, body.subject_id, body.name);
  }

  @UseGuards(JwtAuthGuard)
  @Get("list")
  @ApiQuery({ name: "status", required: false })
  @ApiQuery({ name: "limit", required: false })
  @ApiQuery({ name: "offset", required: false })
  @ApiResponse({ status: 200, description: "List suggestions with optional status filter" })
  async list(
    @Query("status") status?: string,
    @Query("limit") limit?: string,
    @Query("offset") offset?: string,
  ) {
    const validStatus = ["pending", "approved", "rejected"].includes(status ?? "")
      ? (status as "pending" | "approved" | "rejected")
      : undefined;
    return this.service.listFiltered(
      validStatus,
      limit ? parseInt(limit, 10) : 50,
      offset ? parseInt(offset, 10) : 0,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get("pending")
  @ApiResponse({ status: 200, description: "List pending suggestions (admin)" })
  async listPending() {
    return this.service.listPending();
  }

  @UseGuards(JwtAuthGuard)
  @Get("pending/count")
  @ApiResponse({ status: 200, description: "Count pending suggestions" })
  async pendingCount() {
    const count = await this.service.pendingCount();
    return { count };
  }

  @UseGuards(JwtAuthGuard)
  @Get("mine")
  @ApiResponse({ status: 200, description: "My suggestions" })
  async listMine(@Req() req: any) {
    const userId = req.user?.userId ?? req.user?.id;
    return this.service.listMine(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post(":id/approve")
  @HttpCode(200)
  @ApiResponse({ status: 200, description: "Approve suggestion" })
  async approve(
    @Req() req: any,
    @Param("id", ParseIntPipe) id: number,
    @Body() body: { name?: string },
  ) {
    const adminId = req.user?.userId ?? req.user?.id;
    return this.service.approve(id, adminId, body?.name);
  }

  @UseGuards(JwtAuthGuard)
  @Post(":id/reject")
  @HttpCode(200)
  @ApiResponse({ status: 200, description: "Reject suggestion" })
  async reject(
    @Req() req: any,
    @Param("id", ParseIntPipe) id: number,
    @Body()
    body: {
      action: "void" | "replace";
      replacement_name?: string;
      reason?: string;
    },
  ) {
    const adminId = req.user?.userId ?? req.user?.id;
    return this.service.reject(
      id,
      adminId,
      body.action ?? "void",
      body.replacement_name,
      body.reason,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post("run-migration-columns")
  @HttpCode(200)
  @ApiResponse({ status: 200, description: "Add missing columns to chair_suggestions" })
  async runMigrationColumns() {
    const qr = this.service.getQueryRunner();
    await qr.connect();
    try {
      const cols: any[] = await qr.query("SHOW COLUMNS FROM chair_suggestions");
      const existing = new Set(cols.map((c: any) => c.Field));

      const toAdd: string[] = [];
      if (!existing.has("source_url")) toAdd.push("ADD COLUMN `source_url` VARCHAR(500) NULL");
      if (!existing.has("source")) toAdd.push("ADD COLUMN `source` VARCHAR(50) NULL");
      if (!existing.has("confidence")) toAdd.push("ADD COLUMN `confidence` ENUM('high','medium','low') NULL");

      if (toAdd.length === 0) {
        return { status: "already_applied", columns: Array.from(existing) };
      }

      await qr.query(`ALTER TABLE chair_suggestions ${toAdd.join(", ")}`);

      const colsAfter: any[] = await qr.query("SHOW COLUMNS FROM chair_suggestions");
      return {
        status: "applied",
        added: toAdd.length,
        columns: colsAfter.map((c: any) => ({ field: c.Field, type: c.Type, nullable: c.Null })),
      };
    } catch (e: any) {
      return { status: "error", message: e?.message };
    } finally {
      await qr.release();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post("bulk-from-scrape")
  @HttpCode(200)
  @ApiResponse({ status: 200, description: "Bulk create from scraper" })
  async bulkFromScrape(
    @Body()
    body: {
      entries: {
        subject_id: number;
        name: string;
        source_url?: string;
        source?: string;
        confidence?: "high" | "medium" | "low";
      }[];
    },
  ) {
    return this.service.bulkFromScrape(body.entries || []);
  }

  @UseGuards(JwtAuthGuard)
  @Post("bulk-approve")
  @HttpCode(200)
  @ApiResponse({ status: 200, description: "Bulk approve suggestions" })
  async bulkApprove(
    @Req() req: any,
    @Body() body: { ids: number[] },
  ) {
    const adminId = req.user?.userId ?? req.user?.id;
    return this.service.bulkApprove(body.ids || [], adminId);
  }
}
