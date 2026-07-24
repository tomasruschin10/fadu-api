import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards, ParseIntPipe, HttpStatus, HttpCode, Req, Logger, ForbiddenException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { CommentService } from './comment.service';
import { CommentResponseDto } from './dto/response-comment.dto';
import { PayloadComment } from './interfaces/comment.interface';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Comments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('comments')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post('create')
  @ApiOperation({ summary: 'Create a new comment' })
  @ApiResponse({ status: 201, description: 'The comment has been successfully created.', type: CommentResponseDto })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() commentData: PayloadComment, @Req() req): Promise<CommentResponseDto> {
    commentData.user_id = req.user.userId;
    return this.commentService.create(commentData);
  }

  @Get()
  @ApiOperation({ summary: 'Get all comments' })
  @ApiResponse({ status: 200, description: 'Return all comments.', type: [CommentResponseDto] })
  async getAll(): Promise<CommentResponseDto[]> {
    return this.commentService.getAll();
  }

  @Get('recent/:limit')
  @ApiOperation({ summary: 'Get recent comments' })
  @ApiParam({ name: 'limit', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return recent comments.', type: [CommentResponseDto] })
  async getRecentComments(@Param('limit', ParseIntPipe) limit: number): Promise<CommentResponseDto[]> {
    return this.commentService.getRecentComments(limit || 10);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a comment by id' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the comment.', type: CommentResponseDto })
  @ApiResponse({ status: 404, description: 'Comment not found.' })
  async getById(@Param('id', ParseIntPipe) id: number): Promise<CommentResponseDto> {
    return this.commentService.getById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a comment' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'The comment has been successfully updated.', type: CommentResponseDto })
  @ApiResponse({ status: 404, description: 'Comment not found.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() commentData: PayloadComment,
    @Req() req,
  ): Promise<CommentResponseDto> {
    await this.commentService.verifyOwnership(id, req.user.userId);
    return this.commentService.update(id, commentData);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a comment' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 204, description: 'The comment has been successfully deleted.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id', ParseIntPipe) id: number, @Req() req): Promise<void> {
    await this.commentService.verifyOwnership(id, req.user.userId);
    return this.commentService.softDelete(id);
  }

  @Post(':id/report')
  @ApiOperation({ summary: 'Report a comment' })
  @ApiParam({ name: 'id', type: 'number' })
  async reportComment(@Param('id', ParseIntPipe) id: number, @Body() body: { reason?: string }, @Req() req): Promise<{ message: string }> {
    return this.commentService.reportComment(id, req.user.userId, body?.reason);
  }

  @Get('post/:postId')
  @ApiOperation({ summary: 'Get comments by post id' })
  @ApiParam({ name: 'postId', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the comments for the post.', type: [CommentResponseDto] })
  async getCommentsByPostId(@Param('postId', ParseIntPipe) postId: number): Promise<CommentResponseDto[]> {
    return this.commentService.getCommentsByPostId(postId);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get comments by user id' })
  @ApiParam({ name: 'userId', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the comments for the user.', type: [CommentResponseDto] })
  async getCommentsByUserId(@Param('userId', ParseIntPipe) userId: number): Promise<CommentResponseDto[]> {
    return this.commentService.getCommentsByUserId(userId);
  }

  @Get('count/:postId')
  @ApiOperation({ summary: 'Count comments for a post' })
  @ApiParam({ name: 'postId', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the count of comments for the post.', type: Number })
  async countCommentsByPostId(@Param('postId', ParseIntPipe) postId: number): Promise<number> {
    return this.commentService.countCommentsByPostId(postId);
  }
}