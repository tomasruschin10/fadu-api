import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { ThreadRepository } from 'src/modules/database/repositories/threadRepository.service';
import { ThreadResponseDto } from './dto/thread-response.dto';
import { PayloadThread, ThreadWithCounters } from './interfaces/thread.interface';
import { plainToClass } from 'class-transformer';
import { Thread } from 'src/models/thread.entity';
import { CareerService } from '../career/career.service';
import { CareerRepository } from 'src/modules/database/repositories/careerRepository.service';

@Injectable()
export class ThreadService {
  private readonly logger = new Logger(ThreadService.name);

  constructor(
    private readonly threadRepository: ThreadRepository,
    private readonly careerRespository: CareerRepository,
  ) {}

  private logInfo(method: string, message: string, data?: any) {
    this.logger.log(`[${method}] ${message}`, data);
  }

  private logError(method: string, message: string, error: any, data?: any) {
    this.logger.error(`[${method}] ${message}`, error, data);
  }

  async getAllThreads(page: string, per_page: string, showUnpublished:boolean): Promise<PaginationResponseDto<ThreadResponseDto[]>> {
    try {
      const result = await this.threadRepository.getAllThreads(page, per_page, showUnpublished);
      this.logInfo('getAllThreads', `Threads retrieved successfully`, result);
      return result;
    } catch (error) {
      this.logError('getAllThreads', 'Error retrieving threads', error);
      throw error;
    }
  }

  async getThreadById(id: number): Promise<ThreadResponseDto> {
    try {
      const thread = await this.threadRepository.getById(id);
      this.logInfo('getThreadById', `Thread retrieved successfully: ${id}`, thread);
      return this.toResponseDto(thread);
    } catch (error) {
      this.logError('getThreadById', `Error retrieving thread: ${id}`, error);
      throw error;
    }
  }

  async createThread(threadData: PayloadThread): Promise<ThreadResponseDto> {
    try {
      if (threadData.career_id) {
        await this.careerRespository.getById(threadData.career_id);
      }
      const newThread = await this.threadRepository.create(threadData);
      this.logInfo('createThread', 'Thread created successfully', newThread);
      return this.toResponseDto(newThread);
    } catch (error) {
      this.logError('createThread', 'Error creating thread', error, threadData);
      throw error;
    }
  }

  async updateThread(id: number, threadData: PayloadThread): Promise<ThreadResponseDto> {
    try {
      const updatedThread = await this.threadRepository.update(id, threadData);
      this.logInfo('updateThread', `Thread updated successfully: ${id}`, updatedThread);
      return this.toResponseDto(updatedThread);
    } catch (error) {
      this.logError('updateThread', `Error updating thread: ${id}`, error, threadData);
      throw error;
    }
  }

  async toggleThreadPublishStatus(id: number): Promise<ThreadResponseDto> {
    try {
      const thread = await this.threadRepository.getById(id);
      if (!thread) {
        throw new Error('Thread not found');
      }
      thread.is_published = !thread.is_published;
      const updatedThread = await this.threadRepository.update(id, thread);
      this.logInfo('toggleThreadPublishStatus', `Thread publish status toggled: ${id}`, updatedThread);
      return this.toResponseDto(updatedThread);
    } catch (error) {
      this.logError('toggleThreadPublishStatus', `Error toggling thread publish status: ${id}`, error);
      throw error;
    }
  }

  async deleteThread(id: number): Promise<void> {
    try {
      const deletedThread = await this.threadRepository.delete(id);
      this.logInfo('deleteThread', `Thread deleted successfully: ${id}`, deletedThread);
      return deletedThread;
    } catch (error) {
      this.logError('deleteThread', `Error deleting thread: ${id}`, error);
      throw error;
    }
  }

  private toResponseDto(thread: Thread | ThreadWithCounters): ThreadResponseDto {
    return plainToClass(ThreadResponseDto, thread, { excludeExtraneousValues: true, });
  }
}