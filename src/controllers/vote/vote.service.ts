import { Injectable, NotFoundException, Logger, ForbiddenException } from '@nestjs/common';
import { VoteRepository } from 'src/modules/database/repositories/voteRepository.service';
import { Vote } from 'src/models/vote.entity';
import { PayloadVote } from './interfaces/vote.interface';
import { VoteResponseDto } from './dto/vote-response.dto';
import { plainToClass } from 'class-transformer';
import { PostRepository } from 'src/modules/database/repositories/postRepository.service';

@Injectable()
export class VoteService {
  private readonly logger = new Logger(VoteService.name);

  constructor(
    private readonly voteRepository: VoteRepository,
    private readonly postRepository: PostRepository
  ) {}

  private logInfo(method: string, message: string, data?: any) {
    this.logger.log(`[${method}] ${message}`, data);
  }

  private logError(method: string, message: string, error: any, data?: any) {
    this.logger.error(`[${method}] ${message}`, error.stack, data);
  }

  async create(voteData: PayloadVote): Promise<VoteResponseDto> {
    this.logInfo('create', 'Creating new vote', voteData);
    try {
      const post = await this.postRepository.getById(voteData.post_id);
      if (!post) {
        throw new NotFoundException(`Post with ID ${voteData.post_id} not found`);
      }
      const voteOfUserInPost = await this.voteRepository.getUserVoteForPost(voteData.user_id, voteData.post_id);
      if (voteOfUserInPost) {
        throw new ForbiddenException(`User already voted in this post`);
      }
      const vote = await this.voteRepository.create(voteData);
      this.logInfo('create', 'Vote created successfully', { voteId: vote.id });
      return this.toResponseDto(vote);
    } catch (error) {
      this.logError('create', 'Error creating vote', error, voteData);
      throw error;
    }
  }

  async getAll(): Promise<VoteResponseDto[]> {
    this.logInfo('getAll', 'Fetching all votes');
    try {
      const votes = await this.voteRepository.getAll();
      this.logInfo('getAll', `Fetched ${votes.length} votes`);
      return votes.map(vote => this.toResponseDto(vote));
    } catch (error) {
      this.logError('getAll', 'Error fetching all votes', error);
      throw error;
    }
  }

  async getById(id: number): Promise<VoteResponseDto> {
    this.logInfo('getById', `Fetching vote with id ${id}`);
    try {
      const vote = await this.voteRepository.getById(id);
      if (!vote) {
        throw new NotFoundException(`Vote with ID ${id} not found`);
      }
      this.logInfo('getById', `Vote found`, { voteId: id });
      return this.toResponseDto(vote);
    } catch (error) {
      this.logError('getById', `Error fetching vote with id ${id}`, error);
      throw error;
    }
  }

  async update(id: number, voteData: PayloadVote): Promise<VoteResponseDto> {
    this.logInfo('update', `Updating vote with id ${id}`, voteData);
    try {
      const actualVote = await this.getById(id);
      voteData.post_id = actualVote.post.id;
      const vote = await this.voteRepository.update(id, voteData);
      this.logInfo('update', `Vote updated successfully`, { voteId: id });
      return this.toResponseDto(vote);
    } catch (error) {
      this.logError('update', `Error updating vote with id ${id}`, error, voteData);
      throw error;
    }
  }

  async delete(id: number): Promise<void> {
    this.logInfo('delete', `Deleting vote with id ${id}`);
    try {
      await this.getById(id);
      await this.voteRepository.delete(id);
      this.logInfo('delete', `Vote deleted successfully`, { voteId: id });
    } catch (error) {
      this.logError('delete', `Error deleting vote with id ${id}`, error);
      throw error;
    }
  }

  async getVotesByPostId(postId: number): Promise<VoteResponseDto[]> {
    this.logInfo('getVotesByPostId', `Fetching votes for post with id ${postId}`);
    try {
      const post = await this.postRepository.getById(postId);
      if (!post) {
        throw new NotFoundException(`Post with ID ${postId} not found`);
      }
      const votes = await this.voteRepository.getVotesByPostId(postId);
      this.logInfo('getVotesByPostId', `Fetched ${votes.length} votes for post ${postId}`);
      return votes.map(vote => this.toResponseDto(vote));
    } catch (error) {
      this.logError('getVotesByPostId', `Error fetching votes for post with id ${postId}`, error);
      throw error;
    }
  }

  async getVotesByUserId(userId: number): Promise<VoteResponseDto[]> {
    this.logInfo('getVotesByUserId', `Fetching votes for user with id ${userId}`);
    try {
      const votes = await this.voteRepository.getVotesByUserId(userId);
      this.logInfo('getVotesByUserId', `Fetched ${votes.length} votes for user ${userId}`);
      return votes.map(vote => this.toResponseDto(vote));
    } catch (error) {
      this.logError('getVotesByUserId', `Error fetching votes for user with id ${userId}`, error);
      throw error;
    }
  }

  async getUserVoteForPost(userId: number, postId: number): Promise<VoteResponseDto | undefined> {
    this.logInfo('getUserVoteForPost', `Fetching vote for user ${userId} on post ${postId}`);
    try {
      const vote = await this.voteRepository.getUserVoteForPost(userId, postId);
      if (vote) {
        this.logInfo('getUserVoteForPost', `Vote found for user ${userId} on post ${postId}`);
      } else {
        this.logInfo('getUserVoteForPost', `No vote found for user ${userId} on post ${postId}`);
      }
      return vote ? this.toResponseDto(vote) : undefined;
    } catch (error) {
      this.logError('getUserVoteForPost', `Error fetching vote for user ${userId} on post ${postId}`, error);
      throw error;
    }
  }

  private toResponseDto(vote: Vote): VoteResponseDto {
    return plainToClass(VoteResponseDto, vote, { excludeExtraneousValues: true, });
  }
}