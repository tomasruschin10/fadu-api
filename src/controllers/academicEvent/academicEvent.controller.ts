import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Query,
  Req,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiParam, ApiQuery, ApiResponse } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { AcademicEventService } from "./academicEvent.service";

@ApiTags("AcademicEvent")
@Controller("academic-events")
export class AcademicEventController {
  constructor(private readonly academicEventService: AcademicEventService) {}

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
    const userId = req.user?.id;
    return this.academicEventService.getByFacultyWithPersonal(
      facultyId,
      userId,
      from,
    );
  }
}
