import { Injectable, NotFoundException } from '@nestjs/common';
import { CommentRepository } from '../../modules/database/repositories/commentRepository.service';
import { Comment } from '../../models/comment.entity';
import { PayloadComment } from './interfaces/comment.interface';
import { CommentResponseDto } from './dto/response-comment.dto';
import { plainToClass } from 'class-transformer';

@Injectable()
export class CommentService {
  constructor(
    private commentRepository: CommentRepository
  ) {}

  async create(commentData: PayloadComment): Promise<CommentResponseDto> {
    const comment = await this.commentRepository.create(commentData);
    return this.toResponseDto(comment);
  }

  async getAll(): Promise<CommentResponseDto[]> {
    const comments = await this.commentRepository.getAll();
    return comments.map(comment => this.toResponseDto(comment));
  }

  async getById(id: number): Promise<CommentResponseDto> {
    const comment = await this.commentRepository.getById(id);
    if (!comment) {
      throw new NotFoundException(`Comment with ID ${id} not found`);
    }
    return this.toResponseDto(comment);
  }

  async update(id: number, commentData: PayloadComment): Promise<CommentResponseDto> {
    const actualComment = await this.commentRepository.getById(id);

    commentData.post_id = actualComment.post_id; // Set post_id to actual post_id before updating
    commentData.user_id = actualComment.user_id; // Set user_id to actual user_id before updating

    const updatedComment = await this.commentRepository.update(id, commentData);
    return this.toResponseDto(updatedComment);
  }

  async softDelete(id: number): Promise<void> {
    await this.commentRepository.softDelete(id);
  }

  async getCommentsByPostId(postId: number): Promise<CommentResponseDto[]> {
    const comments = await this.commentRepository.getCommentsByPostId(postId);
    return comments.map(comment => this.toResponseDto(comment));
  }

  async getCommentsByUserId(userId: number): Promise<CommentResponseDto[]> {
    const comments = await this.commentRepository.getCommentsByUserId(userId);
    return comments.map(comment => this.toResponseDto(comment));
  }

  async countCommentsByPostId(postId: number): Promise<number> {
    return await this.commentRepository.countCommentsByPostId(postId);
  }

  async getRecentComments(limit: number = 10): Promise<CommentResponseDto[]> {
    const comments = await this.commentRepository.getRecentComments(limit);
    return comments;
  }

  private toResponseDto(comment: Comment): CommentResponseDto {
    console.log(comment)
    return plainToClass(CommentResponseDto, comment, { excludeExtraneousValues: true });
  }
}