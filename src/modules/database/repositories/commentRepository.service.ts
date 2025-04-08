import { Injectable, Inject } from '@nestjs/common';
import { Repository } from "typeorm";
import { Comment } from 'src/models/comment.entity';
import { PayloadComment } from 'src/controllers/comment/interfaces/comment.interface';

@Injectable()
export class CommentRepository {
    constructor(
        @Inject('COMMENT_REPOSITORY')
        private commentRepository: Repository<Comment>,
    ) { }

    async create(commentData: PayloadComment): Promise<Comment> {
        const comment = this.commentRepository.create(commentData);
        return await this.commentRepository.save(comment);
    }

    async getAll(): Promise<Comment[]> {
        return await this.commentRepository.find({
            relations: ['user', 'post'],
            where: { is_deleted: false }
        });
    }

    async getById(id: number): Promise<Comment> {
        return await this.commentRepository.findOne({
            where: { id, is_deleted: false },
            relations: ['user', 'post']
        });
    }

    async update(id: number, commentData: PayloadComment): Promise<Comment> {
        await this.commentRepository.update(id, commentData);
        return await this.getById(id);
    }

    async softDelete(id: number): Promise<void> {
        await this.commentRepository.update(id, { is_deleted: true });
    }

    async getCommentsByPostId(postId: number): Promise<Comment[]> {
        return await this.commentRepository.find({
            where: { post_id: postId, is_deleted: false },
            relations: ['user'],
            order: { created_at: 'DESC' }
        });
    }

    async getCommentsByUserId(userId: number): Promise<Comment[]> {
        return await this.commentRepository.find({
            where: { user_id: userId, is_deleted: false },
            relations: ['post'],
            order: { created_at: 'DESC' }
        });
    }

    async countCommentsByPostId(postId: number): Promise<number> {
        return await this.commentRepository.count({
            where: { post_id: postId, is_deleted: false }
        });
    }

    async getRecentComments(limit: number = 10): Promise<Comment[]> {
        return await this.commentRepository.find({
            where: { is_deleted: false },
            relations: ['user', 'post'],
            order: { created_at: 'DESC' },
            take: limit
        });
    }
}