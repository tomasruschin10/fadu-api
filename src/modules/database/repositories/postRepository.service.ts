import { Injectable, Inject } from '@nestjs/common';
import { Repository } from "typeorm";
import { Post } from 'src/models/post.entity';
import { PayloadPost } from 'src/controllers/post/interfaces/post.interface';
import { UserRepository } from './userRepository.service';

@Injectable()
export class PostRepository {
    constructor(
        @Inject('POST_REPOSITORY')
        private postRepository: Repository<Post>,
        private readonly userRepository: UserRepository,
    ) { }

    async create(postData: PayloadPost): Promise<Post> {
        const user = await this.userRepository.findById(postData.user_id);
        const post = this.postRepository.create({...postData, user });
        await this.postRepository.save(post);
        return await this.getById(post.id);
    }

    async getAll(): Promise<Post[]> {
        return await this.postRepository.find({
            where: { is_deleted: false },
            relations: ['user', 'thread', 'comments', 'votes', 'image'],
            order: { is_pinned: 'DESC', last_activity_at: 'DESC' }
        });
    }

    async getById(id: number): Promise<Post> {
        return await this.postRepository.findOne({
            where: { id, is_deleted: false },
            relations: ['user', 'thread', 'comments', 'votes', 'image']
        });
    }

    async update(id: number, postData: PayloadPost): Promise<Post> {
        await this.postRepository.update(id, postData);
        return await this.getById(id);
    }

    async delete(id: number): Promise<void> {
        await this.postRepository.delete(id);
    }

    async softDelete(id: number): Promise<void> {
        await this.postRepository.update(id, { is_deleted: true });
    }

    async getPostsByUserId(userId: number): Promise<Post[]> {
        return await this.postRepository.find({
            where: { user_id: userId, is_deleted: false },
            relations: ['thread', 'comments', 'votes', 'image'],
            order: { created_at: 'DESC' }
        });
    }

    async getPostsByThreadId(threadId: number): Promise<Post[]> {
        return await this.postRepository.find({
            where: { thread_id: threadId, is_deleted: false, is_published: true },
            relations: ['user', 'comments', 'votes', 'image'],
            order: { is_pinned: 'DESC', created_at: 'DESC' }
        });
    }

    async getPinnedPosts(): Promise<Post[]> {
        return await this.postRepository.find({
            where: { is_pinned: true, is_deleted: false },
            relations: ['user', 'thread', 'comments', 'votes', 'image'],
            order: { last_activity_at: 'DESC' }
        });
    }

    async updateLastActivity(id: number): Promise<void> {
        await this.postRepository.update(id, { last_activity_at: new Date() });
    }

    async getRecentPosts(limit: number = 10): Promise<Post[]> {
        return await this.postRepository.find({
            where: { is_deleted: false, is_published: true },
            relations: ['user', 'thread', 'comments', 'votes', 'image'],
            order: { created_at: 'DESC' },
            take: limit
        });
    }

    async countPostsByThreadId(threadId: number): Promise<number> {
        return await this.postRepository.count({
            where: { thread_id: threadId, is_deleted: false }
        });
    }

    async searchPosts(searchTerm: string): Promise<Post[]> {
        return await this.postRepository.createQueryBuilder('post')
            .where('post.is_deleted = :isDeleted', { isDeleted: false })
            .andWhere('(post.title LIKE :searchTerm OR post.content LIKE :searchTerm)', { searchTerm: `%${searchTerm}%` })
            .andHaving('post.is_published = :isPublished', { isPublished: true })
            .leftJoinAndSelect('post.user', 'user')
            .leftJoinAndSelect('post.thread', 'thread')
            .leftJoinAndSelect('post.image', 'image')
            .orderBy('post.last_activity_at', 'DESC')
            .getMany();
    }

    async getCountsCommentsAndVotes(post: Post) {
        const commentsTotal = await post.commentsCount()
        const votesTotal = await post.votesCount()
        return { commentsTotal, votesTotal  };
    }
}