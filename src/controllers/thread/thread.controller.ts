import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, ParseIntPipe, Req, ParseBoolPipe, UseInterceptors, UploadedFile } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ThreadService } from './thread.service';
import { ThreadResponseDto } from './dto/thread-response.dto';
import { PayloadThread } from './interfaces/thread.interface';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { FirestorageService } from '../firestorage/firestorage.service';


@ApiTags('Threads')
@UseGuards(JwtAuthGuard)
@Controller('threads')
export class ThreadController {
  constructor(
    private readonly threadService: ThreadService,
    private readonly firestorageService: FirestorageService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all threads' })
  @ApiResponse({ status: 200, description: 'Return all threads.', type: PaginationResponseDto })
  async getAllThreads(
    @Req() req,
    @Query('page') page: string = '1',
    @Query('per_page') per_page: string = '10',
    @Query('showUnpublished', ParseBoolPipe) showUnpublished: boolean = false,
  ): Promise<PaginationResponseDto<ThreadResponseDto[]>> {
    const faculty_id = req['facultyId'];
    return this.threadService.getAllThreads(page, per_page, showUnpublished, faculty_id || null);
  }

  @Get('user')
  @ApiOperation({ summary: 'Get all threads' })
  @ApiResponse({ status: 200, description: 'Return all threads.', type: PaginationResponseDto })
  async getAllThreadsForUser(
    @Query('page') page: string = '1',
    @Query('per_page') per_page: string = '10',
    @Req() req
  ): Promise<PaginationResponseDto<ThreadResponseDto[]>> {
    const userId = req.user.userId;
    return this.threadService.getAllThreadsForUser(page, per_page, +userId);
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
  @UseInterceptors(FileInterceptor('image'))
  async createThread(@Body() threadData: PayloadThread, @Req() req, @UploadedFile() file: Express.Multer.File): Promise<ThreadResponseDto> {
    threadData.user_id = req.user.userId;
    const fileUploaded = await this.uploadFile(file)
    const faculty_id = req['facultyId'];
    threadData.faculty_id = faculty_id || null;
    return this.threadService.createThread(threadData, fileUploaded);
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

  @Put(':id/toggle-publish')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Toggle publish status of a thread' })
  @ApiResponse({ status: 200, description: 'The thread publish status has been successfully toggled.', type: ThreadResponseDto })
  @ApiResponse({ status: 404, description: 'Thread not found.' })
  async toggleThreadPublishStatus(
    @Param('id', ParseIntPipe) id: number
  ): Promise<ThreadResponseDto> {
    return this.threadService.toggleThreadPublishStatus(id);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a thread' })
  @ApiResponse({ status: 200, description: 'The thread has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Thread not found.' })
  async deleteThread(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.threadService.deleteThread(id);
  }

  async uploadFile(file) {
    if(!file) return null;

    let tm = Date.now();
    return await this.firestorageService.uploadFile('threads', file, tm);
  }
}