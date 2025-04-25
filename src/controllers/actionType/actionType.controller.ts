import { Controller, Get, Post, Put, Delete, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { ActionTypeService } from './actionType.service';
import { ActionTypeResponseDto } from './dto/actionType-response.dto';
import { PayloadActionType } from './interfaces/actionType.interface';

@ApiTags('Action Types')
@Controller('action-types')
export class ActionTypeController {
  constructor(private readonly actionTypeService: ActionTypeService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new action type' })
  @ApiResponse({ status: 201, description: 'The action type has been successfully created.', type: ActionTypeResponseDto })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createActionTypeDto: PayloadActionType): Promise<ActionTypeResponseDto> {
    return this.actionTypeService.create(createActionTypeDto);
  }

  @Get('all')
  @ApiOperation({ summary: 'Get all action types' })
  @ApiResponse({ status: 200, description: 'Return all action types.', type: [ActionTypeResponseDto] })
  async findAll(): Promise<ActionTypeResponseDto[]> {
    return this.actionTypeService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a action type by id' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the action type.', type: ActionTypeResponseDto })
  @ApiResponse({ status: 404, description: 'Action type not found.' })
  async findOne(@Param('id') id: string): Promise<ActionTypeResponseDto> {
    return this.actionTypeService.findOne(+id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a action type' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'The action type has been successfully updated.', type: ActionTypeResponseDto })
  @ApiResponse({ status: 404, description: 'Action type not found.' })
  async update(@Param('id') id: string, @Body() updateActionTypeDto: PayloadActionType): Promise<ActionTypeResponseDto> {
    return this.actionTypeService.update(+id, updateActionTypeDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a action type' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 204, description: 'The action type has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Action type not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    return this.actionTypeService.remove(+id);
  }
}