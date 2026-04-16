import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiQuery, ApiResponse } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { UserEventService } from "./userEvent.service";
import {
  UserEventCreateDto,
  UserEventUpdateDto,
} from "./dto/UserEventDto.dto";

@ApiTags("UserEvent")
@Controller("user-events")
export class UserEventController {
  constructor(private readonly userEventService: UserEventService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  @ApiQuery({ name: "month", required: false, type: Number })
  @ApiQuery({ name: "year", required: false, type: Number })
  @ApiResponse({ status: 200, description: "List user events" })
  async list(
    @Req() req: any,
    @Query("month") month?: string,
    @Query("year") year?: string,
  ) {
    const userId = req.user?.userId ?? req.user?.id;
    return this.userEventService.list(
      userId,
      month ? parseInt(month, 10) : undefined,
      year ? parseInt(year, 10) : undefined,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  @ApiResponse({ status: 201, description: "Create user event" })
  async create(@Req() req: any, @Body() body: UserEventCreateDto) {
    const userId = req.user?.userId ?? req.user?.id;
    return this.userEventService.create(userId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Put(":id")
  @ApiResponse({ status: 200, description: "Update user event" })
  async update(
    @Req() req: any,
    @Param("id", ParseIntPipe) id: number,
    @Body() body: UserEventUpdateDto,
  ) {
    const userId = req.user?.userId ?? req.user?.id;
    return this.userEventService.update(userId, id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(":id")
  @ApiResponse({ status: 200, description: "Delete user event" })
  async remove(
    @Req() req: any,
    @Param("id", ParseIntPipe) id: number,
  ) {
    const userId = req.user?.userId ?? req.user?.id;
    return this.userEventService.remove(userId, id);
  }
}
