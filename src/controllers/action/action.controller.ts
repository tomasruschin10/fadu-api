import { Controller, Get, Post, Body, Param, Delete, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { ActionService } from './action.service';
import { ActionResponseDto } from './dto/action-response.dto';
import { ActionTypeEnum } from '../actionType/ActionType.enum';

@ApiTags('Actions')
@Controller('actions')
export class ActionController {
  constructor(private readonly actionService: ActionService) {}

  @Post('create/:actionTypeId')
  @ApiOperation({ summary: 'Create a new action' })
  @ApiResponse({ status: 201, description: 'The action has been successfully created.', type: ActionResponseDto })
  @HttpCode(HttpStatus.CREATED)
  async createAction(@Param('actionTypeId') actionTypeId: number): Promise<ActionResponseDto> {
    return this.actionService.createAction(+actionTypeId);
  }

  @Get('all')
  @ApiOperation({ summary: 'Get all actions' })
  @ApiResponse({ status: 200, description: 'Return all actions.', type: [ActionResponseDto] })
  async getAllActions(): Promise<ActionResponseDto[]> {
    return this.actionService.getAllActions();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an action by id' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the action.', type: ActionResponseDto })
  @ApiResponse({ status: 404, description: 'Action not found.' })
  async getActionById(@Param('id') id: number): Promise<ActionResponseDto> {
    return this.actionService.getActionById(id);
  }

  @Get('type/:actionTypeId')
  @ApiOperation({ summary: 'Get an action by action type id' })
  @ApiParam({ name: 'actionTypeId', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the action.', type: ActionResponseDto })
  @ApiResponse({ status: 404, description: 'Action not found.' })
  async getActionByActionTypeId(@Param('actionTypeId') actionTypeId: number): Promise<ActionResponseDto> {
    return this.actionService.getActionByActionTypeId(actionTypeId);
  }

  @Get('type-name/:actionTypeName')
  @ApiOperation({ summary: 'Get an action by action type name' })
  @ApiParam({ name: 'actionTypeName', enum: ActionTypeEnum })
  @ApiResponse({ status: 200, description: 'Return the action.', type: ActionResponseDto })
  @ApiResponse({ status: 404, description: 'Action not found.' })
  async getActionByActionTypeName(@Param('actionTypeName') actionTypeName: keyof typeof ActionTypeEnum): Promise<ActionResponseDto> {
    return this.actionService.getActionByActionTypeName(actionTypeName);
  }

  @Delete('type/:actionTypeId')
  @ApiOperation({ summary: 'Delete an action by action type id' })
  @ApiParam({ name: 'actionTypeId', type: 'number' })
  @ApiResponse({ status: 204, description: 'The action has been successfully deleted.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteActionByActionTypeId(@Param('actionTypeId') actionTypeId: number): Promise<void> {
    await this.actionService.deleteActionByActionTypeId(actionTypeId);
  }
}