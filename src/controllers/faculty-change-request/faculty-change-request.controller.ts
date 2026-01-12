import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Delete,
  Param,
  UseGuards,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '@/decorators/current-user.decorator';
import { User } from '@/models/user.entity';
import { FacultyChangeRequestService } from './faculty-change-request.service';
import { CreateFacultyChangeRequestDto } from './dto/create-faculty-change-request.dto';
import { UpdateFacultyChangeRequestDto } from './dto/update-faculty-change-request.dto';
import { FacultyChangeRequestResponseDto } from './dto/faculty-change-request-response.dto';
import { FacultyChangeRequestStatus } from './enum/status.enum';

@ApiTags('Faculty Change Requests')
@Controller('faculty-change-requests')
export class FacultyChangeRequestController {
  constructor(
    private readonly facultyChangeRequestService: FacultyChangeRequestService,
  ) {}

  @Post('create')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a new faculty change request',
    description: 'Allows a user to request a faculty change',
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Faculty change request created successfully',
    type: FacultyChangeRequestResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'User or faculty not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Current and requested faculties cannot be the same',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'User already has a pending faculty change request',
  })
  async create(
    @CurrentUser() user: User,
    @Body() createFacultyChangeRequestDto: CreateFacultyChangeRequestDto,
  ): Promise<FacultyChangeRequestResponseDto> {
    return await this.facultyChangeRequestService.create(
      user.id,
      createFacultyChangeRequestDto,
    );
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get all faculty change requests',
    description: 'Retrieve all faculty change requests with pagination',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Items per page (default: 10)',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Faculty change requests retrieved successfully',
    type: [FacultyChangeRequestResponseDto],
  })
  async findAll(
    @Query('page', new ParseIntPipe()) page: number = 1,
    @Query('limit', new ParseIntPipe()) limit: number = 10,
  ): Promise<{
    data: FacultyChangeRequestResponseDto[];
    total: number;
    page: number;
    limit: number;
  }> {
    return await this.facultyChangeRequestService.findAll(page, limit);
  }

  @Get('by-user')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get faculty change requests by current user',
    description: 'Retrieve all faculty change requests for the current user',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'User faculty change requests retrieved successfully',
    type: [FacultyChangeRequestResponseDto],
  })
  async findByUserId(
    @CurrentUser() user: User,
  ): Promise<FacultyChangeRequestResponseDto[]> {
    return await this.facultyChangeRequestService.findByUserId(user.id);
  }

  @Get('by-status/:status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get faculty change requests by status',
    description: 'Retrieve faculty change requests filtered by status',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Faculty change requests retrieved successfully',
    type: [FacultyChangeRequestResponseDto],
  })
  async findByStatus(
    @Param('status') status: FacultyChangeRequestStatus,
  ): Promise<FacultyChangeRequestResponseDto[]> {
    return await this.facultyChangeRequestService.findByStatus(status);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get a faculty change request by ID',
    description: 'Retrieve a specific faculty change request',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Faculty change request retrieved successfully',
    type: FacultyChangeRequestResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Faculty change request not found',
  })
  async findById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<FacultyChangeRequestResponseDto> {
    return await this.facultyChangeRequestService.findById(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Update a faculty change request',
    description: 'Update status or reason of a faculty change request',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Faculty change request updated successfully',
    type: FacultyChangeRequestResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Faculty change request not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Cannot update status of a non-pending request',
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateFacultyChangeRequestDto: UpdateFacultyChangeRequestDto,
  ): Promise<FacultyChangeRequestResponseDto> {
    return await this.facultyChangeRequestService.update(
      id,
      updateFacultyChangeRequestDto,
    );
  }

  @Post(':id/approve')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Approve a faculty change request',
    description: 'Change the status of a request to APPROVED',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Faculty change request approved successfully',
    type: FacultyChangeRequestResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Faculty change request not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Only pending requests can be approved',
  })
  async approve(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<FacultyChangeRequestResponseDto> {
    return await this.facultyChangeRequestService.approve(id);
  }

  @Post(':id/reject')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Reject a faculty change request',
    description: 'Change the status of a request to REJECTED',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Faculty change request rejected successfully',
    type: FacultyChangeRequestResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Faculty change request not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Only pending requests can be rejected',
  })
  async reject(
    @Param('id', ParseIntPipe) id: number,
    @Body('reason') reason?: string,
  ): Promise<FacultyChangeRequestResponseDto> {
    return await this.facultyChangeRequestService.reject(id, reason);
  }

  @Post(':id/cancel')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Cancel a faculty change request',
    description: 'Change the status of a request to CANCELLED',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Faculty change request cancelled successfully',
    type: FacultyChangeRequestResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Faculty change request not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Only pending requests can be cancelled',
  })
  async cancel(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<FacultyChangeRequestResponseDto> {
    return await this.facultyChangeRequestService.cancel(id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Delete a faculty change request',
    description: 'Permanently delete a faculty change request',
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Faculty change request deleted successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Faculty change request not found',
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.facultyChangeRequestService.delete(id);
  }
}