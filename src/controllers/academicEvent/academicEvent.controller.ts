import {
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
