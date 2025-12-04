import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Thread } from 'src/models/thread.entity';
import { PayloadThread, ThreadWithCounters } from 'src/controllers/thread/interfaces/thread.interface';
import { ThreadResponseDto } from 'src/controllers/thread/dto/thread-response.dto';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { SharedService } from 'src/modules/shared/shared.service';
import { plainToClass, plainToInstance } from 'class-transformer';

@Injectable()
export class ThreadRepository {
    constructor(
        @Inject('THREAD_REPOSITORY')
        private threadRepository: Repository<Thread>,
        private sharedService: SharedService,
    ) { }

    async create(threadData: PayloadThread): Promise<Thread> {
        const thread = this.threadRepository.create(threadData);
        return await this.threadRepository.save(thread);
    }

    async getAllThreads(
        page: string,
        per_page: string,
        showUnpublished: boolean = false,
        faculty_id: number | null,
    ): Promise<PaginationResponseDto<ThreadResponseDto[]>> {
        const offset = (parseInt(page) - 1) * parseInt(per_page);
        const query = this.threadRepository.createQueryBuilder('t')
            .leftJoinAndSelect('t.moderator', 'moderator')
            .leftJoinAndSelect('t.user', 'user')
            .leftJoinAndSelect('t.career', 'career')
            .leftJoinAndSelect('t.image', 'image')
            .orderBy('t.created_at', 'ASC')
            .skip(offset)
            .take(parseInt(per_page));

        let filtersQueries: string[] = [];
        let filtersValues: object = {};

        if (!showUnpublished) {
            filtersQueries.push('t.is_published = :isPublished');
            filtersValues['isPublished'] = true;
        }

        if (faculty_id) {
            filtersQueries.push('t.faculty_id = :faculty_id OR t.faculty_id IS NULL');
            filtersValues['faculty_id'] = faculty_id;
        }

        if (filtersQueries.length > 0) {
            query.where(filtersQueries.join(' AND '), filtersValues);
        }

        const queryResult = await query.getMany();
        const dataWithCounters = await Promise.all(queryResult.map(async (thread) => {
            const postTotal = await this.getPostsCount(thread);
            return {
                ...thread,
                postTotal,
            };
        }));
        const data = plainToInstance(ThreadResponseDto, dataWithCounters, { excludeExtraneousValues: true });

        const filters = { filtersQueries, filtersValues };
        return await this.sharedService.formatPagination<ThreadResponseDto>(page, per_page, data, this.threadRepository, filters);
    }

    async getAllThreadsForUser(
        page: string,
        per_page: string,
        career_id: number,
        faculty_id: number | null,
    ): Promise<PaginationResponseDto<ThreadResponseDto[]>> {
        const offset = (parseInt(page) - 1) * parseInt(per_page);
        const query = this.threadRepository.createQueryBuilder('t')
            .leftJoinAndSelect('t.moderator', 'moderator')
            .leftJoinAndSelect('t.user', 'user')
            .leftJoinAndSelect('t.career', 'career')
            .leftJoinAndSelect('t.image', 'image')
            .orderBy('t.created_at', 'ASC')
            .skip(offset)
            .take(parseInt(per_page));

        let filtersQueries: string[] = [];
        let filtersValues: object = {};

        filtersQueries.push('t.is_published = :isPublished');
        filtersValues['isPublished'] = true;

        filtersQueries.push('t.career_id = :career_id OR t.career_id IS NULL');
        filtersValues['career_id'] = career_id;

        if (faculty_id) {
            filtersQueries.push('t.faculty_id = :faculty_id');
            filtersValues['faculty_id'] = faculty_id;
        }

        if (filtersQueries.length > 0) {
            query.where(filtersQueries.join(' AND '), filtersValues);
        }

        const queryResult = await query.getMany();
        const dataWithCounters = await Promise.all(queryResult.map(async (thread) => {
            const postTotal = await this.getPostsCount(thread);
            return {
                ...thread,
                postTotal,
            };
        }));
        const data = plainToInstance(ThreadResponseDto, dataWithCounters, { excludeExtraneousValues: true });

        const filters = { filtersQueries, filtersValues };
        return await this.sharedService.formatPagination<ThreadResponseDto>(page, per_page, data, this.threadRepository, filters);
    }

    async getById(id: number): Promise<ThreadWithCounters> {
        const thread = await this.threadRepository.findOne({ where: { id }, relations: ['moderator', 'user', 'career', 'image'] });
        if (!thread) {
            throw new NotFoundException()
        }
        const postTotal = await this.getPostsCount(thread);
        return {
            ...thread,
            postTotal,
        }
    }

    async update(id: number, threadData: PayloadThread) : Promise<ThreadWithCounters> {
        const thread = await this.getById(id);
        if (!thread) {
            throw new Error('Thread not found');
        }
        Object.assign(thread, threadData);
        await this.threadRepository.save(thread);
        return await this.getById(id);
    }

    async delete(id: number): Promise<void> {
        await this.threadRepository.delete(id);
    }

    async getPostsCount(thread: Thread): Promise<number> {
        return await thread.postsCount();
    }
}