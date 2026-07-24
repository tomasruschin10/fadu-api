import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { CommentRepository } from '../../modules/database/repositories/commentRepository.service';
import { Comment } from '../../models/comment.entity';
import { PayloadComment } from './interfaces/comment.interface';
import { CommentResponseDto } from './dto/response-comment.dto';
import { plainToClass } from 'class-transformer';
import { PostRepository } from 'src/modules/database/repositories/postRepository.service';
import { UserActionService } from '../userAction/userAction.service';
import { ContentReportRepository } from 'src/modules/database/repositories/contentReportRepository.service';

@Injectable()
export class CommentService {
  constructor(
    private commentRepository: CommentRepository,
    private postRepository: PostRepository,
    private readonly userActionService: UserActionService,
    private readonly contentReportRepository: ContentReportRepository,
  ) {}

  async create(commentData: PayloadComment): Promise<CommentResponseDto> {
    const post = await this.postRepository.getById(commentData.post_id);
    if (!post) {
      throw new NotFoundException(`Post with ID ${commentData.post_id} not found`);
    }
    const comment = await this.commentRepository.create(commentData);
    await this.userActionService.checkAndCreateAction('PARTICIPATE_FORUM', commentData.user_id)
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

    if (!actualComment) {
      throw new NotFoundException(`Comment with ID ${id} not found`);
    }

    const post = await this.postRepository.getById(commentData.post_id);
    if (!post) {
      throw new NotFoundException(`Post with ID ${commentData.post_id} not found`);
    }

    commentData.post_id = actualComment.post_id; // Set post_id to actual post_id before updating
    commentData.user_id = actualComment.user_id; // Set user_id to actual user_id before updating

    const updatedComment = await this.commentRepository.update(id, commentData);
    return this.toResponseDto(updatedComment);
  }

  async verifyOwnership(commentId: number, userId: number): Promise<void> {
    const comment = await this.commentRepository.getById(commentId);
    if (!comment) throw new NotFoundException(`Comment with ID ${commentId} not found`);
    if (comment.user_id !== userId) {
      throw new ForbiddenException('Solo podés modificar tus propios comentarios');
    }
  }

  async softDelete(id: number): Promise<void> {
    await this.commentRepository.softDelete(id);
  }

  async getCommentsByPostId(postId: number): Promise<CommentResponseDto[]> {
    const post = await this.postRepository.getById(postId);
    if (!post) {
      throw new NotFoundException(`Post with ID ${postId} not found`);
    }
    const comments = await this.commentRepository.getCommentsByPostId(postId);
    return comments.map(comment => this.toResponseDto(comment));
  }

  async getCommentsByUserId(userId: number): Promise<CommentResponseDto[]> {
    const comments = await this.commentRepository.getCommentsByUserId(userId);
    return comments.map(comment => this.toResponseDto(comment));
  }

  async countCommentsByPostId(postId: number): Promise<number> {
    const post = await this.postRepository.getById(postId);
    if (!post) {
      throw new NotFoundException(`Post with ID ${postId} not found`);
    }
    return await this.commentRepository.countCommentsByPostId(postId);
  }

  async getRecentComments(limit: number = 10): Promise<CommentResponseDto[]> {
    const comments = await this.commentRepository.getRecentComments(limit);
    return comments;
  }

  async reportComment(commentId: number, reporterId: number, reason?: string): Promise<{ message: string }> {
    await this.contentReportRepository.create(reporterId, 'comment', commentId, reason);
    return { message: 'Reporte recibido.' };
  }

  private toResponseDto(comment: Comment): CommentResponseDto {
    return plainToClass(CommentResponseDto, comment, { excludeExtraneousValues: true });
  }
}