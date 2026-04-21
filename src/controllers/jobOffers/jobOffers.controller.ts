import {
  Body,
  Controller,
  Get,
  HttpCode,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiQuery } from "@nestjs/swagger";

import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { JobOfferRepository } from "src/modules/database/repositories/jobOfferRepository.service";
import { JobOfferSource } from "src/models/jobOffer.entity";
import {
  CreateManualJobOfferDto,
  UpdateJobOfferDto,
} from "./dto/JobOfferDto.dto";
import { JobScraperService } from "./job-scraper.service";

@ApiTags("JobOffers")
@Controller("job-offers")
export class JobOffersController {
  constructor(
    private readonly repo: JobOfferRepository,
    private readonly scraper: JobScraperService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  @ApiQuery({ name: "faculty_id", required: false })
  @ApiQuery({ name: "source", required: false })
  @ApiQuery({ name: "active", required: false })
  @ApiQuery({ name: "page", required: false })
  @ApiQuery({ name: "per_page", required: false })
  async list(
    @Query("faculty_id") facultyId?: string,
    @Query("source") source?: string,
    @Query("active") active?: string,
    @Query("page") page?: string,
    @Query("per_page") perPage?: string,
  ) {
    const filter: any = {
      facultyId: facultyId ? parseInt(facultyId, 10) : undefined,
      source: source as JobOfferSource | undefined,
      page: page ? parseInt(page, 10) : 1,
      perPage: perPage ? parseInt(perPage, 10) : 20,
    };
    if (typeof active === "string") {
      filter.active = active === "true" || active === "1";
    } else {
      filter.active = true;
    }
    const { data, total } = await this.repo.list(filter);
    return { data, total, page: filter.page, per_page: filter.perPage };
  }

  /**
   * Public web variant of GET /job-offers. No JWT guard — used by the
   * Astro SSR pages on muyapp.com to render the public offers feed.
   * Same underlying query as the authenticated list, but accepts
   * offset/limit instead of page/per_page.
   */
  @Get("web")
  @ApiQuery({ name: "faculty_id", required: false })
  @ApiQuery({ name: "limit", required: false })
  @ApiQuery({ name: "offset", required: false })
  async listWeb(
    @Query("faculty_id") facultyId?: string,
    @Query("limit") limit?: string,
    @Query("offset") offset?: string,
  ) {
    const parsedLimit = limit ? parseInt(limit, 10) : 20;
    const parsedOffset = offset ? parseInt(offset, 10) : 0;
    const { data, total } = await this.repo.list({
      facultyId: facultyId ? parseInt(facultyId, 10) : undefined,
      active: true,
      limit: Number.isFinite(parsedLimit) ? parsedLimit : 20,
      offset: Number.isFinite(parsedOffset) ? parsedOffset : 0,
    });
    return {
      data,
      total,
      limit: Number.isFinite(parsedLimit) ? parsedLimit : 20,
      offset: Number.isFinite(parsedOffset) ? parsedOffset : 0,
    };
  }

  @UseGuards(JwtAuthGuard)
  @Get(":id")
  async detail(@Param("id", ParseIntPipe) id: number) {
    const offer = await this.repo.getById(id);
    if (!offer) throw new NotFoundException("offer not found");
    return offer;
  }

  @UseGuards(JwtAuthGuard)
  @Post("batch-insert")
  @HttpCode(200)
  async batchInsert(
    @Body()
    body: {
      offers: {
        source: string;
        source_id: string;
        title: string;
        company?: string;
        location?: string;
        description?: string;
        url: string;
        faculty_ids?: number[];
        company_logo_url?: string;
      }[];
    },
  ) {
    const result = { created: 0, updated: 0, skipped: 0, total: body.offers?.length || 0 };
    for (const o of body.offers || []) {
      try {
        const res = await this.repo.upsertBySource(
          o.source as any,
          o.source_id,
          {
            title: o.title?.slice(0, 255),
            company: o.company?.slice(0, 255) || null,
            location: o.location?.slice(0, 255) || null,
            description: o.description || null,
            url: o.url?.slice(0, 500),
            faculty_ids: o.faculty_ids || null,
            career_ids: null,
            is_active: 1,
            company_logo_url: o.company_logo_url?.slice(0, 500) || null,
          },
        );
        if (res.inserted) result.created++;
        else result.updated++;
      } catch (e) {
        result.skipped++;
      }
    }
    return result;
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async createManual(@Body() body: CreateManualJobOfferDto) {
    return this.repo.create({
      title: body.title,
      company: body.company ?? null,
      location: body.location ?? null,
      description: body.description ?? null,
      url: body.url,
      source: "manual",
      source_id: `manual-${Date.now()}`,
      faculty_ids: body.faculty_ids,
      career_ids: body.career_ids ?? null,
      is_active: 1,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Put(":id")
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() body: UpdateJobOfferDto,
  ) {
    const patch: any = { ...body };
    if (typeof patch.is_active === "boolean") {
      patch.is_active = patch.is_active ? 1 : 0;
    }
    const updated = await this.repo.update(id, patch);
    if (!updated) throw new NotFoundException("offer not found");
    return updated;
  }

  @UseGuards(JwtAuthGuard)
  @Post("add-logo-column")
  @HttpCode(200)
  async addLogoColumn() {
    const qr = (this.repo as any).repo.manager.connection.createQueryRunner();
    await qr.connect();
    try {
      const cols: any[] = await qr.query("SHOW COLUMNS FROM job_offers LIKE 'company_logo_url'");
      if (cols.length > 0) return { action: 'already_exists' };
      await qr.query("ALTER TABLE job_offers ADD COLUMN company_logo_url VARCHAR(500) NULL AFTER career_ids");
      return { action: 'added' };
    } finally {
      await qr.release();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post("create-table")
  @HttpCode(200)
  async createTable() {
    const qr = (this.repo as any).repo.manager.connection.createQueryRunner();
    await qr.connect();
    try {
      const tables: any[] = await qr.query(
        "SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'job_offers'",
      );
      if (tables.length > 0) return { action: 'already_exists' };
      await qr.query(`
        CREATE TABLE job_offers (
          id INT AUTO_INCREMENT PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          company VARCHAR(255) NULL,
          location VARCHAR(255) NULL,
          description TEXT NULL,
          url VARCHAR(500) NOT NULL,
          source ENUM('google_jobs','linkedin','zonajobs','manual') NOT NULL,
          source_id VARCHAR(255) NULL,
          faculty_ids JSON NULL,
          career_ids JSON NULL,
          company_logo_url VARCHAR(500) NULL,
          is_active TINYINT NOT NULL DEFAULT 1,
          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          INDEX idx_job_offers_active_created (is_active, created_at),
          UNIQUE INDEX unique_source (source, source_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
      `);
      return { action: 'created' };
    } finally {
      await qr.release();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post("scrape/run")
  async forceScrape() {
    return this.scraper.runOnce("manual");
  }

  @UseGuards(JwtAuthGuard)
  @Post("scrape/run-generic")
  async forceGenericScrape() {
    return this.scraper.runGeneric("manual");
  }
}
