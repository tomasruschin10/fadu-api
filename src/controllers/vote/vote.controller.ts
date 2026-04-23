import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, Req, ForbiddenException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { VoteService } from './vote.service';
import { VoteResponseDto } from './dto/vote-response.dto';
import { PayloadVote } from './interfaces/vote.interface';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Votes')
@Controller('votes')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class VoteController {
  constructor(private readonly voteService: VoteService) {}

  @Post('create')
  @ApiOperation({ summary: 'Create a new vote' })
  @ApiResponse({ status: 201, description: 'The vote has been successfully created.', type: VoteResponseDto })
  async create(@Body() voteData: PayloadVote, @Req() req): Promise<VoteResponseDto> {
    voteData.user_id = req.user.userId;
    return this.voteService.create(voteData);
  }

  @Get()
  @ApiOperation({ summary: 'Get all votes' })
  @ApiResponse({ status: 200, description: 'Return all votes.', type: [VoteResponseDto] })
  async getAll(): Promise<VoteResponseDto[]> {
    return this.voteService.getAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a vote by id' })
  @ApiResponse({ status: 200, description: 'Return the vote.', type: VoteResponseDto })
  async getById(@Param('id') id: number): Promise<VoteResponseDto> {
    return this.voteService.getById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a vote' })
  @ApiResponse({ status: 200, description: 'The vote has been successfully updated.', type: VoteResponseDto })
  async update(@Param('id') id: number, @Body() voteData: PayloadVote, @Req() req): Promise<VoteResponseDto> {
    const vote = await this.voteService.getById(id);
    if ((vote as any).user_id !== req.user.userId) {
      throw new ForbiddenException('Solo podés modificar tus propios votos');
    }
    voteData.user_id = req.user.userId;
    return this.voteService.update(id, voteData);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a vote' })
  @ApiResponse({ status: 200, description: 'The vote has been successfully deleted.' })
  async delete(@Param('id') id: number, @Req() req): Promise<void> {
    const vote = await this.voteService.getById(id);
    if ((vote as any).user_id !== req.user.userId) {
      throw new ForbiddenException('Solo podés eliminar tus propios votos');
    }
    return this.voteService.delete(id);
  }

  @Get('post/:postId')
  @ApiOperation({ summary: 'Get votes by post id' })
  @ApiResponse({ status: 200, description: 'Return votes for a specific post.', type: [VoteResponseDto] })
  async getVotesByPostId(@Param('postId') postId: number): Promise<VoteResponseDto[]> {
    return this.voteService.getVotesByPostId(postId);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get votes by user id' })
  @ApiResponse({ status: 200, description: 'Return votes for a specific user.', type: [VoteResponseDto] })
  async getVotesByUserId(@Param('userId') userId: number): Promise<VoteResponseDto[]> {
    return this.voteService.getVotesByUserId(userId);
  }

  @Get('user/:userId/post/:postId')
  @ApiOperation({ summary: 'Get user vote for a specific post' })
  @ApiResponse({ status: 200, description: 'Return the user vote for a specific post.', type: VoteResponseDto })
  async getUserVoteForPost(@Param('userId') userId: number, @Param('postId') postId: number): Promise<VoteResponseDto | undefined> {
    return this.voteService.getUserVoteForPost(userId, postId);
  }
}