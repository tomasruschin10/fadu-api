import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, Req } from '@nestjs/common';
import { UserInteractionService } from './user-interactions.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateUserInteractionDto, UserInteractionResponseDto } from './dto/user-interactions.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('User Interactions')
@Controller('user-interactions')
@UseGuards(JwtAuthGuard)
export class UserInteractionsController {
  constructor(private readonly userInteractionService: UserInteractionService) {}

  @Post('create')
  @ApiOperation({ summary: 'Create a new user interaction' })
  @ApiResponse({ status: 201, description: 'The interaction has been successfully created.', type: UserInteractionResponseDto })
  async createInteraction(@Body() createUserInteractionDto: CreateUserInteractionDto): Promise<UserInteractionResponseDto> {
    return this.userInteractionService.createInteraction(createUserInteractionDto);
  }


  @Get('panel')
  @ApiOperation({ summary: 'Get user interactions for panel' })
  @ApiResponse({ status: 200, description: 'Return user interactions for panel view.' })
  async getUserInteractionsForPanel(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query('sortBy') sortBy: string = 'created_at',
    @Query('order') order: 'ASC' | 'DESC' = 'ASC',
    @Query('email') email?: string,
    @Query('contentType') contentType?: string,
    @Query('interactionType') interactionType?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const filters = { email, contentType, interactionType, startDate, endDate };
    return this.userInteractionService.listUserInteractionsForPanel(page, limit, sortBy, order, filters);
  }

  @Get('export')
  @ApiOperation({ summary: 'Get all user interactions for export' })
  @ApiResponse({ status: 200, description: 'Return all user interactions for export.' })
  async getAllUserInteractionsForExport(
    @Query('email') email?: string,
    @Query('contentType') contentType?: string,
    @Query('interactionType') interactionType?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const filters = { email, contentType, interactionType, startDate, endDate };
    return this.userInteractionService.getAllUserInteractionsForExport(filters);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user interaction by id' })
  @ApiResponse({ status: 200, description: 'Return the user interaction.', type: UserInteractionResponseDto })
  async getInteraction(@Param('id') id: number): Promise<UserInteractionResponseDto> {
    return this.userInteractionService.getInteractionById(id);
  }

  @Get('user/:userId')
  async getUserInteractions(@Param('userId') userId: number) {
    return this.userInteractionService.getUserInteractions(userId);
  }

  @Get('content/:contentType/:contentId')
  async getContentInteractions(
    @Param('contentType') contentType: "promotion" | "news" | "advertisement",
    @Param('contentId') contentId: number
  ) {
    return this.userInteractionService.getContentInteractions(contentType, contentId);
  }

  @Delete(':id')
  async deleteInteraction(@Param('id') id: number) {
    return this.userInteractionService.deleteInteraction(id);
  }

  @Get('count/:contentType')
  async getInteractionCount(@Param('contentType') contentType: string) {
    return this.userInteractionService.getInteractionCountByContentType(contentType);
  }

  @Get('most-interacted/:contentType')
  async getMostInteracted(
    @Param('contentType') contentType: "promotion" | "news" | "advertisement",
    @Query('limit') limit: number = 10
  ) {
    return this.userInteractionService.getMostInteractedContent(contentType, limit);
  }

  @Post('record')
  @ApiOperation({ summary: 'Record a new user interaction' })
  @ApiResponse({ status: 201, description: 'The interaction has been successfully recorded.', type: UserInteractionResponseDto })
  async recordInteraction(@Body() createUserInteractionDto: CreateUserInteractionDto, @Req() req): Promise<UserInteractionResponseDto> {
    createUserInteractionDto.user_id = req.user.userId
    return this.userInteractionService.recordInteraction(
      createUserInteractionDto.user_id,
      createUserInteractionDto.content_type,
      createUserInteractionDto.content_id,
      createUserInteractionDto.interaction_type,
      createUserInteractionDto.section_name
    );
  }
}