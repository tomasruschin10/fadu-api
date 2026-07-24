import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PostRepository } from 'src/modules/database/repositories/postRepository.service';
import { Post } from 'src/models/post.entity';
import { PayloadPost, PostWithCounters } from './interfaces/post.interface';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';
import { PostResponseDto } from './dto/post-response.dto';
import { plainToClass } from 'class-transformer';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { ImageRepository } from 'src/modules/database/repositories/imageRepository.service';
import { UserActionService } from '../userAction/userAction.service';
import { ThreadRepository } from '@/modules/database/repositories/threadRepository.service';
import { CareerRepository } from '@/modules/database/repositories/careerRepository.service';
import { UserBlockRepository } from 'src/modules/database/repositories/userBlockRepository.service';
import { ContentReportRepository } from 'src/modules/database/repositories/contentReportRepository.service';

@Injectable()
export class PostService {
  private readonly logger = new Logger(PostService.name);

  constructor(
    private readonly postRepository: PostRepository,
    private readonly userRepository: UserRepository,
    private readonly imageRepository: ImageRepository,
    private readonly userActionService: UserActionService,
    private readonly threadRepository: ThreadRepository,
    private readonly careerRepository: CareerRepository,
    private readonly userBlockRepository: UserBlockRepository,
    private readonly contentReportRepository: ContentReportRepository,
  ) {}

  private logInfo(method: string, message: string, data?: any) {
    this.logger.log(`[${method}] ${message}`, data);
  }

  private logError(method: string, message: string, error: any, data?: any) {
    this.logger.error(`[${method}] ${message}`, error, data);
  }

  private async addCountersToPost(post: Post): Promise<PostWithCounters> {
    const { votesTotal, commentsTotal } = await this.postRepository.getCountsCommentsAndVotes(post);
    return { ...post, votesTotal, commentsTotal };
  }

  private async addCountersToPosts(posts: Post[]): Promise<PostWithCounters[]> {
    return await Promise.all(posts.map(post => this.addCountersToPost(post)));
  }

  async createPost(postData: PayloadPost, image: {url:string, name:string}): Promise<PostResponseDto> {
    try {
      await this.userRepository.findById(postData.user_id);
      if (image) {
        postData.image_id = (await this.imageRepository.create(image)).id;
      } else {
        postData.image_id = null;
      }
      const Thread = await this.threadRepository.getById(postData.thread_id);
      postData.faculty_id = Thread.faculty_id;
      const newPost = await this.postRepository.create(postData);
      await this.userActionService.checkAndCreateAction('PARTICIPATE_FORUM', postData.user_id);
      this.logInfo('createPost', 'Post created successfully', newPost);
      return this.toResponseDto(newPost);
    } catch (error) {
      this.logError('createPost', 'Error creating post', error, postData);
      throw error;
    }
  }

  async getAllPosts(page:string, per_page:string, showDeleted:boolean, showUnpublished: boolean, faculty_id: number | null, userId: number | null = null): Promise<PaginationResponseDto<PostResponseDto[]>> {
    try {
      const blockedUserIds = userId
        ? await this.userBlockRepository.getMutuallyBlockedIds(userId)
        : [];
      const posts = await this.postRepository.getAll(page, per_page, showDeleted, showUnpublished, faculty_id, blockedUserIds);
      this.logInfo('getAllPosts', `Retrieved ${posts.data.length} posts`);
      return posts;
    } catch (error) {
      this.logError('getAllPosts', 'Error retrieving all posts', error);
      throw error;
    }
  }

  async getPostById(id: number, user_id:number): Promise<PostResponseDto> {
    try {
      const post = await this.postRepository.getById(id, user_id);
      if (!post) {
        throw new NotFoundException(`Post with id ${id} not found`);
      }
      const postWithCounters = await this.addCountersToPost(post);
      this.logInfo('getPostById', `Retrieved post with id: ${id}`, post);
      return this.toResponseDto(postWithCounters);
    } catch (error) {
      this.logError('getPostById', `Error retrieving post with id: ${id}`, error);
      throw error;
    }
  }


  async updatePost(id: number, postData: PayloadPost): Promise<PostResponseDto> {
    try {
      const updatedPost = await this.postRepository.update(id, postData);
      this.logInfo('updatePost', `Updated post with id: ${id}`, updatedPost);
      return this.toResponseDto(updatedPost);
    } catch (error) {
      this.logError('updatePost', `Error updating post with id: ${id}`, error, postData);
      throw error;
    }
  }

  async togglePostStatus(id: number): Promise<PostResponseDto> {
    try {
      const post = await this.postRepository.getById(id);
      if (!post) {
        throw new NotFoundException('Post not found');
      }
      const updatedPost = await this.postRepository.updateStatus(id, !post.is_published);
      this.logInfo('togglePostStatus', `Post status toggled: ${id}`, updatedPost);
      return this.toResponseDto(updatedPost);
    } catch (error) {
      this.logError('togglePostStatus', `Error toggling post status: ${id}`, error);
      throw error;
    }
  }

  async deletePost(id: number): Promise<void> {
    try {
      await this.postRepository.delete(id);
      this.logInfo('deletePost', `Deleted post with id: ${id}`);
    } catch (error) {
      this.logError('deletePost', `Error deleting post with id: ${id}`, error);
      throw error;
    }
  }

  async softDeletePost(id: number): Promise<void> {
    try {
      await this.postRepository.softDelete(id);
      this.logInfo('softDeletePost', `Soft deleted post with id: ${id}`);
    } catch (error) {
      this.logError('softDeletePost', `Error soft deleting post with id: ${id}`, error);
      throw error;
    }
  }

  async getPostsByUserId(userId: number): Promise<PostResponseDto[]> {
    try {
      const posts = await this.postRepository.getPostsByUserId(userId);
      this.logInfo('getPostsByUserId', `Retrieved ${posts.length} posts for user id: ${userId}`);
      const postWithcounters = await this.addCountersToPosts(posts);
      return postWithcounters.map(post => this.toResponseDto(post));
    } catch (error) {
      this.logError('getPostsByUserId', `Error retrieving posts for user id: ${userId}`, error);
      throw error;
    }
  }

  async getPostsByThreadId(threadId: number): Promise<PostResponseDto[]> {
    try {
      const posts = await this.postRepository.getPostsByThreadId(threadId);
      this.logInfo('getPostsByThreadId', `Retrieved ${posts.length} posts for thread id: ${threadId}`);
      const postWithCounters = await this.addCountersToPosts(posts);
      return postWithCounters.map(post => this.toResponseDto(post));
    } catch (error) {
      this.logError('getPostsByThreadId', `Error retrieving posts for thread id: ${threadId}`, error);
      throw error;
    }
  }

  async getPinnedPosts(): Promise<PostResponseDto[]> {
    try {
      const pinnedPosts = await this.postRepository.getPinnedPosts();
      this.logInfo('getPinnedPosts', `Retrieved ${pinnedPosts.length} pinned posts`);
      return pinnedPosts.map(post => this.toResponseDto(post));
    } catch (error) {
      this.logError('getPinnedPosts', 'Error retrieving pinned posts', error);
      throw error;
    }
  }

  async updateLastActivity(id: number): Promise<void> {
    try {
      await this.postRepository.updateLastActivity(id);
      this.logInfo('updateLastActivity', `Updated last activity for post id: ${id}`);
    } catch (error) {
      this.logError('updateLastActivity', `Error updating last activity for post id: ${id}`, error);
      throw error;
    }
  }

  async getRecentPosts(limit: number = 10, userId: number): Promise<PostResponseDto[]> {
    try {
      const career_id = await this.getCareerUser(userId);
      const career = await this.careerRepository.getById(career_id);
      const recentPosts = await this.postRepository.getRecentPosts(limit, career_id, career.faculty_id);
      this.logInfo('getRecentPosts', `Retrieved ${recentPosts.length} recent posts`);
      const postWithcounters = await this.addCountersToPosts(recentPosts);
      return postWithcounters.map(post => this.toResponseDto(post));
    } catch (error) {
      this.logError('getRecentPosts', 'Error retrieving recent posts', error);
      throw error;
    }
  }

  async countPostsByThreadId(threadId: number): Promise<number> {
    try {
      const count = await this.postRepository.countPostsByThreadId(threadId);
      this.logInfo('countPostsByThreadId', `Counted ${count} posts for thread id: ${threadId}`);
      return count;
    } catch (error) {
      this.logError('countPostsByThreadId', `Error counting posts for thread id: ${threadId}`, error);
      throw error;
    }
  }

  async searchPosts(searchTerm: string, faculty_id: number | null): Promise<PostResponseDto[]> {
    try {
      const searchResults = await this.postRepository.searchPosts(searchTerm, faculty_id);
      this.logInfo('searchPosts', `Found ${searchResults.length} posts matching search term: ${searchTerm}`);
      return searchResults.map(post => this.toResponseDto(post));
    } catch (error) {
      this.logError('searchPosts', `Error searching posts with term: ${searchTerm}`, error);
      throw error;
    }
  }

  private toResponseDto(post: Post | PostWithCounters): PostResponseDto {
    return plainToClass(PostResponseDto, post, { excludeExtraneousValues: true });
  }

  private async getCareerUser(userId:number):Promise<null | number> {
    const data = await this.userRepository.findById(userId);
    const careerId = data.career_id;
    if (data.userRole[0] && data.userRole[0].role_id !== 2) {
      return null;
    }
    return careerId;
  }

  async reportPost(postId: number, reporterId: number, reason?: string): Promise<{ message: string }> {
    await this.contentReportRepository.create(reporterId, 'post', postId, reason);
    return { message: 'Reporte recibido.' };
  }
}