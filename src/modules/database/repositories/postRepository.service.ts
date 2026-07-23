import { Injectable, Inject } from '@nestjs/common';
import { Brackets, Repository } from "typeorm";
import { Post } from 'src/models/post.entity';
import { PayloadPost } from 'src/controllers/post/interfaces/post.interface';
import { UserRepository } from './userRepository.service';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { PostResponseDto } from 'src/controllers/post/dto/post-response.dto';
import { plainToInstance } from 'class-transformer';
import { SharedService } from 'src/modules/shared/shared.service';

@Injectable()
export class PostRepository {
    constructor(
        @Inject('POST_REPOSITORY')
        private postRepository: Repository<Post>,
        private readonly userRepository: UserRepository,
        private sharedService: SharedService,
    ) { }

    async create(postData: PayloadPost): Promise<Post> {
        const user = await this.userRepository.findById(postData.user_id);
        const post = this.postRepository.create({...postData, user });
        await this.postRepository.save(post);
        return await this.getById(post.id);
    }

    async getAll(
        page: string,
        per_page: string,
        showDeleted: boolean = false,
        showUnpublished: boolean = false,
        faculty_id: number | null,
        blockedUserIds: number[] = [],
    ): Promise<PaginationResponseDto<PostResponseDto[]>> {
        const offset = (parseInt(page) - 1) * parseInt(per_page);
        const query = this.postRepository.createQueryBuilder('t')
            .leftJoinAndSelect('t.user', 'user')
            .leftJoinAndSelect('t.thread', 'thread')
            .leftJoinAndSelect('t.image', 'image')
            .orderBy('t.is_pinned', 'DESC')
            .addOrderBy('t.last_activity_at', 'DESC')
            .skip(offset)
            .take(parseInt(per_page));

        let filtersQueries: string[] = [];
        let filtersValues: object = {};

        if (!showDeleted) {
            filtersQueries.push('t.is_deleted = :isDeleted');
            filtersValues['isDeleted'] = false;
        }

        if (!showUnpublished) {
            filtersQueries.push('t.is_published = :isPublished');
            filtersValues['isPublished'] = true;
        }

        if (faculty_id) {
            filtersQueries.push('t.faculty_id = :facultyId')
            filtersValues['facultyId'] = faculty_id;
        }

        if (filtersQueries.length > 0) {
            query.where(filtersQueries.join(' AND '), filtersValues);
        }

        if (blockedUserIds.length > 0) {
            query.andWhere('t.user_id NOT IN (:...blockedUserIds)', { blockedUserIds });
        }

        const queryResult = await query.getMany();
        const dataWithCounters = await Promise.all(queryResult.map(async (post) => {
            const { commentsTotal, votesTotal } = await this.getCountsCommentsAndVotes(post);
            return {
                ...post,
                commentsTotal,
                votesTotal,
            };
        }));

        const data = plainToInstance(PostResponseDto, dataWithCounters, { excludeExtraneousValues: true });

        const filters = { filtersQueries, filtersValues };
        return await this.sharedService.formatPagination<PostResponseDto>(page, per_page, data, this.postRepository, filters);
    }

    async getById(id: number, user_id?: number): Promise<Post> {
        const queryBuilder = this.postRepository.createQueryBuilder('post')
            .leftJoinAndSelect('post.user', 'user')
            .leftJoinAndSelect('post.thread', 'thread')
            .leftJoinAndSelect('post.comments', 'comments')
            .leftJoinAndSelect('post.votes', 'votes')
            .leftJoinAndSelect('post.image', 'image')
            .where('post.id = :id', { id })
            .andWhere('post.is_deleted = :isDeleted', { isDeleted: false });

        if (user_id) {
            queryBuilder.addSelect(subQuery => {
                return subQuery
                    .select('COALESCE(vote.vote_type, 0)')
                    .from('votes', 'vote')
                    .where('vote.post_id = post.id')
                    .andWhere('vote.user_id = :user_id', { user_id });
            }, 'user_vote');
        }

        const result = await queryBuilder.getRawAndEntities();

        if (result.entities.length === 0) {
            return null;
        }

        const post = result.entities[0];
        if (user_id) {
            post.userVote = result.raw[0].user_vote || 0;
        }

        return post;
    }

    async update(id: number, postData: PayloadPost): Promise<Post> {
        await this.postRepository.update(id, postData);
        return await this.getById(id);
    }

    async updateStatus(id: number, newStatus:boolean): Promise<Post> {
        await this.postRepository.update(id, {is_published: newStatus});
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

    async getRecentPosts(limit: number = 10, career_id: number | null, faculty_id: number | null): Promise<Post[]> {
        const query = this.postRepository.createQueryBuilder('post')
            .leftJoinAndSelect('post.user', 'user')
            .leftJoinAndSelect('post.thread', 'thread')
            .leftJoinAndSelect('post.comments', 'comments')
            .leftJoinAndSelect('post.votes', 'votes')
            .leftJoinAndSelect('post.image', 'image')
            .where('post.is_deleted = :isDeleted', { isDeleted: false })
            .andWhere('post.is_published = :isPublished', { isPublished: true })
            .andWhere(new Brackets(qb => {
                qb.where('thread.career_id IS NULL')
                    .orWhere('thread.career_id = :career_id', { career_id });
            }))
            .andWhere('thread.is_published = :isPublished', { isPublished: true })
            .orderBy('post.created_at', 'DESC')
            .take(limit);
        
        if (faculty_id) {
            query.andWhere('post.faculty_id = :faculty_id', { faculty_id });
        }
        
        return await query.getMany();
    }

    async countPostsByThreadId(threadId: number): Promise<number> {
        return await this.postRepository.count({
            where: { thread_id: threadId, is_deleted: false }
        });
    }

    async searchPosts(searchTerm: string, faculty_id: number | null): Promise<Post[]> {
        const query = this.postRepository.createQueryBuilder('post')
            .where('post.is_deleted = :isDeleted', { isDeleted: false })
            .andWhere('(post.title LIKE :searchTerm OR post.content LIKE :searchTerm)', { searchTerm: `%${searchTerm}%` })
            .andHaving('post.is_published = :isPublished', { isPublished: true })
            .leftJoinAndSelect('post.user', 'user')
            .leftJoinAndSelect('post.thread', 'thread')
            .leftJoinAndSelect('post.image', 'image')
            .orderBy('post.last_activity_at', 'DESC');

        if (faculty_id) {
            query.andWhere('post.faculty_id = :faculty_id', { faculty_id });
        }

        return await query.getMany();
    }

    async getCountsCommentsAndVotes(post: Post) {
        const commentsTotal = await post.commentsCount()
        const votesTotal = await post.votesCount()
        return { commentsTotal, votesTotal  };
    }
}