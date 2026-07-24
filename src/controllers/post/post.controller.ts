import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, Req, ParseBoolPipe, UseInterceptors, UploadedFile, ForbiddenException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { PostService } from './post.service';
import { PayloadPost } from './interfaces/post.interface';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PostResponseDto } from './dto/post-response.dto';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { FirestorageService } from '../firestorage/firestorage.service';

@ApiTags('Posts')
@Controller('posts')
@UseGuards(JwtAuthGuard)
export class PostController {
  constructor(
    private readonly postService: PostService,
    private readonly firestorageService: FirestorageService,
  ) {}

  @Post('create')
  @ApiOperation({ summary: 'Create a new post' })
  @ApiResponse({ status: 201, description: 'The post has been successfully created.', type: PostResponseDto })
  @UseInterceptors(FileInterceptor('image'))
  async createPost(@Body() postData: PayloadPost, @Req() req, @UploadedFile() file: Express.Multer.File): Promise<PostResponseDto> {
    postData.user_id = req.user.userId
    const fileUploaded = await this.uploadFile(file)
    return this.postService.createPost(postData, fileUploaded);
  }

  @Get('all')
  @ApiOperation({ summary: 'Get all posts' })
  @ApiResponse({ status: 200, description: 'Return all posts.', type: [PostResponseDto] })
  async getAllPosts(
    @Query('page') page: string = '1',
    @Query('per_page') per_page: string = '10',
    @Query('showUnpublished', ParseBoolPipe) showUnpublished: boolean = false,
    @Query('showDeleted') showDeleted: string = "false",
    @Req() req
  ): Promise<PaginationResponseDto<PostResponseDto[]>> {
    const faculty_id = req['facultyId'];
    return this.postService.getAllPosts(page, per_page, Boolean(showDeleted && showDeleted !== 'false'), showUnpublished, faculty_id || null, req.user?.userId || null);
  }

  @Get('recent')
  @ApiOperation({ summary: 'Get recent posts' })
  @ApiQuery({ name: 'limit', required: false, type: 'number' })
  @ApiResponse({ status: 200, description: 'Return recent posts.', type: [PostResponseDto] })
  async getRecentPosts(@Query('limit') limit: number = 10, @Req() req): Promise<PostResponseDto[]> {
    return this.postService.getRecentPosts(limit, req.user.userId);
  }

  @Get('pinned')
  @ApiOperation({ summary: 'Get pinned posts' })
  @ApiResponse({ status: 200, description: 'Return pinned posts.', type: [PostResponseDto] })
  async getPinnedPosts(): Promise<PostResponseDto[]> {
    return this.postService.getPinnedPosts();
  }

  @Get('search')
  @ApiOperation({ summary: 'Search posts' })
  @ApiQuery({ name: 'term', required: true, type: 'string' })
  @ApiResponse({ status: 200, description: 'Return posts matching the search term.', type: [PostResponseDto] })
  async searchPosts(@Query('term') searchTerm: string, @Req() req): Promise<PostResponseDto[]> {
    const faculty_id = req['facultyId'];
    return this.postService.searchPosts(searchTerm, faculty_id || null);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a post by id' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the post.', type: PostResponseDto })
  async getPostById(@Param('id') id: number, @Req() req): Promise<PostResponseDto> {
    return this.postService.getPostById(id, +req.user.userId);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a post' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'The post has been successfully updated.', type: PostResponseDto })
  async updatePost(@Param('id') id: number, @Body() postData: PayloadPost, @Req() req): Promise<PostResponseDto> {
    const post = await this.postService.getPostById(id, req.user.userId);
    if (post.user_id !== req.user.userId) {
      throw new ForbiddenException('Solo podés editar tus propios posts');
    }
    return this.postService.updatePost(id, postData);
  }

  @Put(':id/toggle-publish')
  @ApiOperation({ summary: 'Toggle post status' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'The post status has been successfully toggled.', type: PostResponseDto })
  async togglePostStatus(@Param('id') id: number): Promise<PostResponseDto> {
    return this.postService.togglePostStatus(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a post' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'The post has been successfully deleted.' })
  async deletePost(@Param('id') id: number, @Req() req): Promise<void> {
    const post = await this.postService.getPostById(id, req.user.userId);
    if (post.user_id !== req.user.userId) {
      throw new ForbiddenException('Solo podés eliminar tus propios posts');
    }
    return this.postService.deletePost(id);
  }

  @Delete(':id/soft')
  @ApiOperation({ summary: 'Soft delete a post' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'The post has been successfully soft deleted.' })
  async softDeletePost(@Param('id') id: number, @Req() req): Promise<void> {
    const post = await this.postService.getPostById(id, req.user.userId);
    if (post.user_id !== req.user.userId) {
      throw new ForbiddenException('Solo podés eliminar tus propios posts');
    }
    return this.postService.softDeletePost(id);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get posts by user id' })
  @ApiParam({ name: 'userId', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return posts for the specified user.', type: [PostResponseDto] })
  async getPostsByUserId(@Param('userId') userId: number): Promise<PostResponseDto[]> {
    return this.postService.getPostsByUserId(userId);
  }

  @Post(':id/report')
  @ApiOperation({ summary: 'Report a post' })
  @ApiParam({ name: 'id', type: 'number' })
  async reportPost(@Param('id') id: number, @Body() body: { reason?: string }, @Req() req): Promise<{ message: string }> {
    return this.postService.reportPost(+id, req.user.userId, body?.reason);
  }

  @Get('thread/:threadId')
  @ApiOperation({ summary: 'Get posts by thread id' })
  @ApiParam({ name: 'threadId', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return posts for the specified thread.', type: [PostResponseDto] })
  async getPostsByThreadId(@Param('threadId') threadId: number): Promise<PostResponseDto[]> {
    return this.postService.getPostsByThreadId(threadId);
  }

  @Put(':id/activity')
  @ApiOperation({ summary: 'Update last activity of a post' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'The post activity has been successfully updated.' })
  async updateLastActivity(@Param('id') id: number): Promise<void> {
    return this.postService.updateLastActivity(id);
  }

  @Get('count/:threadId')
  @ApiOperation({ summary: 'Count posts by thread id' })
  @ApiParam({ name: 'threadId', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the count of posts for the specified thread.', type: Number })
  async countPostsByThreadId(@Param('threadId') threadId: number): Promise<number> {
    return this.postService.countPostsByThreadId(threadId);
  }

  async uploadFile(file) {
    if(!file) return null;

    let tm = Date.now();
    return await this.firestorageService.uploadFile('posts', file, tm);
  }
}