import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, Req } from '@nestjs/common';
import { UserModalInteractionService } from './user-modal-interaction.service';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { UserModalInteraction } from 'src/models/user-modal-interaction.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PayloadUserModalInteraction } from './interfaces/user-modal-interaction.interface';

@ApiTags('User Modal Interactions')
@Controller('user-modal-interactions')
@UseGuards(JwtAuthGuard)
export class UserModalInteractionController {
  constructor(private readonly userModalInteractionService: UserModalInteractionService) {}

  @Get()
  @ApiOperation({ summary: 'Get all user modal interactions' })
  @ApiResponse({ status: 200, description: 'Return all user modal interactions.', type: [UserModalInteraction] })
  async findAll() {
    return this.userModalInteractionService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user modal interaction by id' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the user modal interaction.', type: UserModalInteraction })
  @ApiResponse({ status: 404, description: 'User modal interaction not found.' })
  async findOne(@Param('id') id: string) {
    return this.userModalInteractionService.findOne(+id);
  }

  @Post('create')
  @ApiOperation({ summary: 'Create a new user modal interaction' })
  @ApiResponse({ status: 201, description: 'The user modal interaction has been successfully created.', type: UserModalInteraction })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  async create(@Body() payload: PayloadUserModalInteraction, @Req() req) {
    payload.user_id = req.user.userId;
    return this.userModalInteractionService.create(payload);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a user modal interaction' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'The user modal interaction has been successfully updated.', type: UserModalInteraction })
  @ApiResponse({ status: 404, description: 'User modal interaction not found.' })
  async update(@Param('id') id: string, @Body() updateUserModalInteractionDto: any) {
    return this.userModalInteractionService.update(+id, updateUserModalInteractionDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a user modal interaction' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'The user modal interaction has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'User modal interaction not found.' })
  async remove(@Param('id') id: string) {
    return this.userModalInteractionService.remove(+id);
  }
}