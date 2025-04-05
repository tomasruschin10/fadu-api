import { Injectable, Logger } from '@nestjs/common';
import { PostRepository } from 'src/modules/database/repositories/postRepository.service';
import { Post } from 'src/models/post.entity';
import { PayloadPost } from './interfaces/post.interface';
import { UserRepository } from 'src/modules/database/repositories/userRepository.service';

@Injectable()
export class PostService {
  private readonly logger = new Logger(PostService.name);

  constructor(
    private readonly postRepository: PostRepository,
    private readonly userRepository: UserRepository,
  ) {}

  private logInfo(method: string, message: string, data?: any) {
    this.logger.log(`[${method}] ${message}`, data);
  }

  private logError(method: string, message: string, error: any, data?: any) {
    this.logger.error(`[${method}] ${message}`, error, data);
  }

  async createPost(postData: PayloadPost): Promise<Post> {
    try {
      await this.userRepository.findById(postData.user_id);
      const newPost = await this.postRepository.create(postData);
      this.logInfo('createPost', 'Post created successfully', newPost);
      return newPost;
    } catch (error) {
      this.logError('createPost', 'Error creating post', error, postData);
      throw error;
    }
  }

  async getAllPosts(): Promise<Post[]> {
    try {
      const posts = await this.postRepository.getAll();
      this.logInfo('getAllPosts', `Retrieved ${posts.length} posts`);
      return posts;
    } catch (error) {
      this.logError('getAllPosts', 'Error retrieving all posts', error);
      throw error;
    }
  }

  async getPostById(id: number): Promise<Post> {
    try {
      const post = await this.postRepository.getById(id);
      this.logInfo('getPostById', `Retrieved post with id: ${id}`, post);
      return post;
    } catch (error) {
      this.logError('getPostById', `Error retrieving post with id: ${id}`, error);
      throw error;
    }
  }

  async updatePost(id: number, postData: PayloadPost): Promise<Post> {
    try {
      const updatedPost = await this.postRepository.update(id, postData);
      this.logInfo('updatePost', `Updated post with id: ${id}`, updatedPost);
      return updatedPost;
    } catch (error) {
      this.logError('updatePost', `Error updating post with id: ${id}`, error, postData);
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

  async getPostsByUserId(userId: number): Promise<Post[]> {
    try {
      const posts = await this.postRepository.getPostsByUserId(userId);
      this.logInfo('getPostsByUserId', `Retrieved ${posts.length} posts for user id: ${userId}`);
      return posts;
    } catch (error) {
      this.logError('getPostsByUserId', `Error retrieving posts for user id: ${userId}`, error);
      throw error;
    }
  }

  async getPostsByThreadId(threadId: number): Promise<Post[]> {
    try {
      const posts = await this.postRepository.getPostsByThreadId(threadId);
      this.logInfo('getPostsByThreadId', `Retrieved ${posts.length} posts for thread id: ${threadId}`);
      return posts;
    } catch (error) {
      this.logError('getPostsByThreadId', `Error retrieving posts for thread id: ${threadId}`, error);
      throw error;
    }
  }

  async getPinnedPosts(): Promise<Post[]> {
    try {
      const pinnedPosts = await this.postRepository.getPinnedPosts();
      this.logInfo('getPinnedPosts', `Retrieved ${pinnedPosts.length} pinned posts`);
      return pinnedPosts;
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

  async getRecentPosts(limit: number = 10): Promise<Post[]> {
    try {
      const recentPosts = await this.postRepository.getRecentPosts(limit);
      this.logInfo('getRecentPosts', `Retrieved ${recentPosts.length} recent posts`);
      return recentPosts;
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

  async searchPosts(searchTerm: string): Promise<Post[]> {
    try {
      const searchResults = await this.postRepository.searchPosts(searchTerm);
      this.logInfo('searchPosts', `Found ${searchResults.length} posts matching search term: ${searchTerm}`);
      return searchResults;
    } catch (error) {
      this.logError('searchPosts', `Error searching posts with term: ${searchTerm}`, error);
      throw error;
    }
  }
}