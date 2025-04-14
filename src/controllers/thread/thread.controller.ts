import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, ParseIntPipe, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ThreadService } from './thread.service';
import { ThreadResponseDto } from './dto/thread-response.dto';
import { PayloadThread } from './interfaces/thread.interface';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';


@ApiTags('Threads')
@UseGuards(JwtAuthGuard)
@Controller('threads')
export class ThreadController {
  constructor(private readonly threadService: ThreadService) {}

  @Get()
  @ApiOperation({ summary: 'Get all threads' })
  @ApiResponse({ status: 200, description: 'Return all threads.', type: PaginationResponseDto })
  async getAllThreads(
    @Query('page') page: string = '1',
    @Query('per_page') per_page: string = '10',
  ): Promise<PaginationResponseDto<ThreadResponseDto[]>> {
    return this.threadService.getAllThreads(page, per_page);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a thread by id' })
  @ApiResponse({ status: 200, description: 'Return a thread.', type: ThreadResponseDto })
  @ApiResponse({ status: 404, description: 'Thread not found.' })
  async getThreadById(@Param('id', ParseIntPipe) id: number): Promise<ThreadResponseDto> {
    return this.threadService.getThreadById(id);
  }

  @Post('create')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new thread' })
  @ApiResponse({ status: 201, description: 'The thread has been successfully created.', type: ThreadResponseDto })
  async createThread(@Body() threadData: PayloadThread, @Req() req): Promise<ThreadResponseDto> {
    threadData.user_id = req.user.userId;
    return this.threadService.createThread(threadData);
  }

  @Put(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a thread' })
  @ApiResponse({ status: 200, description: 'The thread has been successfully updated.', type: ThreadResponseDto })
  @ApiResponse({ status: 404, description: 'Thread not found.' })
  async updateThread(
    @Param('id', ParseIntPipe) id: number,
    @Body() threadData: PayloadThread
  ): Promise<ThreadResponseDto> {
    return this.threadService.updateThread(id, threadData);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a thread' })
  @ApiResponse({ status: 200, description: 'The thread has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Thread not found.' })
  async deleteThread(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.threadService.deleteThread(id);
  }
}