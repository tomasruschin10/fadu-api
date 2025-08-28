import { Body, Controller, Post, UseGuards, Request, Put, Param, Delete, Get, Query, Req } from '@nestjs/common';
import { ApiResponse, ApiTags, ApiQuery, ApiParam } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { EventsService } from './event.service';
import { EventResponseDto } from './dto/event-response.dto';
import { PayloadEvent } from './interfaces/event.interface';

@ApiTags('Events')
@UseGuards(JwtAuthGuard)
@Controller('events')
export class EventsController {
    constructor(private eventsService: EventsService) {}

    @Get()
    @ApiResponse({ status: 200, description: 'Correct', type: PaginationResponseDto })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'per_page', required: false, type: Number })
    async getAll(
        @Query('page') page: string = "1",
        @Query('per_page') per_page: string = "10",
        @Req() req
    ): Promise<PaginationResponseDto> {
        const faculty_id = req['facultyId'];
        return await this.eventsService.getAllEvents(page, per_page, faculty_id || null);
    }

    @Get(':id')
    @ApiResponse({ status: 200, description: 'Correct', type: EventResponseDto })
    @ApiParam({ name: 'id', required: true, type: Number })
    async getEventById(@Param('id') id: number): Promise<EventResponseDto> {
        return await this.eventsService.getEventById(id);
    }

    @Post('create')
    @ApiResponse({ status: 201, description: 'Created', type: EventResponseDto })
    async createEvent(@Body() eventData: PayloadEvent, @Req() req): Promise<EventResponseDto> {
        const faculty_id = req['facultyId'];
        eventData.faculty_id = faculty_id;
        return await this.eventsService.createEvent(eventData);
    }

    @Put(':id')
    @ApiResponse({ status: 200, description: 'Updated', type: EventResponseDto })
    @ApiParam({ name: 'id', required: true, type: Number })
    async updateEvent(
        @Param('id') id: number,
        @Body() eventData: PayloadEvent
    ): Promise<EventResponseDto> {
        return await this.eventsService.updateEvent(id, eventData);
    }

    @Delete(':id')
    @ApiResponse({ status: 200, description: 'Deleted', type: EventResponseDto })
    @ApiParam({ name: 'id', required: true, type: Number })
    async deleteEvent(@Param('id') id: number): Promise<EventResponseDto> {
        return await this.eventsService.deleteEvent(id);
    }

    @Get('career/:careerId')
    @ApiResponse({ status: 200, description: 'Correct', type: [EventResponseDto] })
    @ApiParam({ name: 'careerId', required: true, type: Number })
    @ApiQuery({ name: 'strictSearch', required: false, type: Boolean })
    async getEventsBySubject(
        @Param('careerId') careerId: number,
        @Query('strictSearch') strictSearch: boolean = false
    ): Promise<EventResponseDto[]> {
        return await this.eventsService.getEventsByCareer(careerId, strictSearch);
    }

    @Get('upcoming/:careerId')
    @ApiResponse({ status: 200, description: 'Correct', type: [EventResponseDto] })
    @ApiParam({ name: 'careerId', required: true, type: Number })
    @ApiQuery({ name: 'limit', required: false, type: Number })
    async getUpcomingEvents(
        @Param('careerId') careerId: number,
        @Query('limit') limit: number = 5,
        @Req() req
    ): Promise<EventResponseDto[]> {
        const faculty_id = req['facultyId'];
        return await this.eventsService.getUpcomingEvents(limit, careerId, faculty_id || null);
    }
}

