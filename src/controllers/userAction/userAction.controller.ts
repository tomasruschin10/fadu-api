import { Controller, Get, Post, Body, Param, Delete, Put, HttpCode, HttpStatus, Query, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { UserActionService } from './userAction.service';
import { UserActionResponseDto } from './dto/userAction.dto';
import { PayloadUserAction } from './interfaces/userAction.interface';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';

@ApiTags('User Actions')
@Controller('user-actions')
export class UserActionController {
  constructor(private readonly userActionService: UserActionService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user action' })
  @ApiResponse({ status: 201, description: 'The user action has been successfully created.', type: UserActionResponseDto })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createUserActionDto: PayloadUserAction): Promise<UserActionResponseDto> {
    return this.userActionService.create(createUserActionDto);
  }

  @Get('all')
  @ApiOperation({ summary: 'Get all user actions' })
  @ApiResponse({ status: 200, description: 'Return all user actions.', type: [UserActionResponseDto] })
  async findAll(
    @Req() req,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ): Promise<PaginationResponseDto<UserActionResponseDto[]>> {
    const faculty_id = req['facultyId'];
    return await this.userActionService.findAll(+page, +limit, faculty_id || null, startDate, endDate);
  }

  @Get('all/export')
  @ApiOperation({ summary: 'Get all user actions' })
  @ApiResponse({ status: 200, description: 'Return all user actions for export.', type: [UserActionResponseDto] })
  async findForExport(
    @Req() req,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ): Promise<UserActionResponseDto[]> {
    const faculty_id = req['facultyId'];
    return await this.userActionService.findForExport(faculty_id, startDate, endDate);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user action by id' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the user action.', type: UserActionResponseDto })
  @ApiResponse({ status: 404, description: 'User action not found.' })
  async findOne(@Param('id') id: number): Promise<UserActionResponseDto> {
    return this.userActionService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a user action' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'The user action has been successfully updated.', type: UserActionResponseDto })
  @ApiResponse({ status: 404, description: 'User action not found.' })
  async update(@Param('id') id: number, @Body() updateUserActionDto: PayloadUserAction): Promise<UserActionResponseDto> {
    return this.userActionService.update(id, updateUserActionDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a user action' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 204, description: 'The user action has been successfully deleted.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: number): Promise<void> {
    return this.userActionService.remove(id);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get all actions for a specific user' })
  @ApiParam({ name: 'userId', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return all actions for the user.', type: [UserActionResponseDto] })
  async findByUserId(@Param('userId') userId: number): Promise<UserActionResponseDto[]> {
    return this.userActionService.findByUserId(userId);
  }

  @Get('action/:actionId')
  @ApiOperation({ summary: 'Get all user actions for a specific action' })
  @ApiParam({ name: 'actionId', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return all user actions for the action.', type: [UserActionResponseDto] })
  async findByActionId(@Param('actionId') actionId: number): Promise<UserActionResponseDto[]> {
    return this.userActionService.findByActionId(actionId);
  }

  @Get('points/:userId')
  @ApiOperation({ summary: 'Get total points for a user' })
  @ApiParam({ name: 'userId', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the total points for the user.', type: Number })
  async getTotalPointsForUser(@Param('userId') userId: number): Promise<number> {
    return this.userActionService.getTotalPointsForUser(userId);
  }
}