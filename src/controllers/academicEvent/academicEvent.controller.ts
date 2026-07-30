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
import { ApiTags, ApiParam, ApiQuery, ApiResponse } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { AcademicEventService } from "./academicEvent.service";
import { AcademicEventRepository } from "src/modules/database/repositories/academicEventRepository.service";
import {
  ACADEMIC_CALENDAR_SEED,
  SEED_FACULTY_IDS,
} from "./academic-calendar-seed";
import { CALENDAR_BATCH } from "./calendar-batch-2026-04-22";

@ApiTags("AcademicEvent")
@Controller("academic-events")
export class AcademicEventController {
  constructor(
    private readonly academicEventService: AcademicEventService,
    private readonly academicEventRepository: AcademicEventRepository,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post("seed")
  @HttpCode(200)
  @ApiResponse({
    status: 200,
    description:
      "Replace academic events for faculties 5, 7, 10, 11, 13 with scraped calendar data",
  })
  async seed() {
    let deleted = 0;
    for (const fid of SEED_FACULTY_IDS) {
      deleted += await this.academicEventRepository.deleteByFaculty(fid);
    }
    const inserted =
      await this.academicEventRepository.bulkInsert(ACADEMIC_CALENDAR_SEED);
    return {
      statusCode: 200,
      deleted,
      inserted: inserted.length,
      faculties: SEED_FACULTY_IDS,
    };
  }

  @UseGuards(JwtAuthGuard)
  @Post("batch-load-2026-04-22")
  @HttpCode(200)
  async batchLoad(@Body() body?: { dryRun?: boolean }) {
    const dryRun = body?.dryRun === true;
    const qr = (this.academicEventRepository as any).academicEventRepository.manager.connection.createQueryRunner();

    await qr.connect();
    if (!dryRun) await qr.startTransaction();

    const result = {
      dryRun,
      created: 0,
      skipped: 0,
      total: CALENDAR_BATCH.length,
      per_faculty: {} as Record<number, { created: number; skipped: number }>,
      rolledBack: false,
    };

    try {
      for (const ev of CALENDAR_BATCH) {
        if (!result.per_faculty[ev.faculty_id]) {
          result.per_faculty[ev.faculty_id] = { created: 0, skipped: 0 };
        }

        const exists = await qr.query(
          'SELECT id FROM academic_events WHERE faculty_id = ? AND title = ? AND start_date = ? LIMIT 1',
          [ev.faculty_id, ev.title, ev.start_date],
        );

        if (exists.length > 0) {
          result.skipped++;
          result.per_faculty[ev.faculty_id].skipped++;
          continue;
        }

        if (!dryRun) {
          await qr.query(
            `INSERT INTO academic_events (faculty_id, title, event_type, start_date, end_date, description, source_url, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
            [ev.faculty_id, ev.title, ev.event_type, ev.start_date, ev.end_date, ev.description, ev.source_url],
          );
        }
        result.created++;
        result.per_faculty[ev.faculty_id].created++;
      }

      if (!dryRun) await qr.commitTransaction();
      return result;
    } catch (e: any) {
      if (!dryRun) await qr.rollbackTransaction();
      return { ...result, created: 0, rolledBack: true, error: e?.message };
    } finally {
      await qr.release();
    }
  }

  // Eventos de FADU (faculty_id=1) — no estaban en ningún seed previo.
  // Llamar una vez post-deploy: POST /academic-events/seed-fadu-2026
  @UseGuards(JwtAuthGuard)
  @Post("seed-fadu-2026")
  @HttpCode(200)
  async seedFadu() {
    const FADU_EVENTS = [
      {
        faculty_id: 1,
        title: "Inicio de clases – 1er cuatrimestre",
        event_type: "classes_start",
        start_date: "2026-03-09",
        end_date: null,
        description: "Inicio del período de clases del 1er cuatrimestre 2026",
        source_url: null,
      },
      {
        faculty_id: 1,
        title: "Inicio de clases – 2do cuatrimestre",
        event_type: "classes_start",
        start_date: "2026-08-10",
        end_date: null,
        description: "Inicio del período de clases del 2do cuatrimestre 2026",
        source_url: null,
      },
    ];
    const qr = (this.academicEventRepository as any).academicEventRepository.manager.connection.createQueryRunner();
    await qr.connect();
    let created = 0, skipped = 0;
    try {
      for (const ev of FADU_EVENTS) {
        const exists = await qr.query(
          'SELECT id FROM academic_events WHERE faculty_id = ? AND title = ? AND start_date = ? LIMIT 1',
          [ev.faculty_id, ev.title, ev.start_date],
        );
        if (exists.length > 0) { skipped++; continue; }
        await qr.query(
          `INSERT INTO academic_events (faculty_id, title, event_type, start_date, end_date, description, source_url, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
          [ev.faculty_id, ev.title, ev.event_type, ev.start_date, ev.end_date, ev.description, ev.source_url],
        );
        created++;
      }
      return { statusCode: 200, created, skipped };
    } finally {
      await qr.release();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Get(":facultyId")
  @ApiParam({ name: "facultyId", required: true, type: Number })
  @ApiQuery({
    name: "from",
    required: false,
    description: "ISO date YYYY-MM-DD. Defaults to today.",
  })
  @ApiResponse({
    status: 200,
    description:
      "Academic events for the faculty, merged with the caller's personal events",
  })
  async getByFaculty(
    @Req() req: any,
    @Param("facultyId", ParseIntPipe) facultyId: number,
    @Query("from") from?: string,
  ) {
    const userId = req.user?.userId ?? req.user?.id;
    return this.academicEventService.getByFacultyWithPersonal(
      facultyId,
      userId,
      from,
    );
  }
}
