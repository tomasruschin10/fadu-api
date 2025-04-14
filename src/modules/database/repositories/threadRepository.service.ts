import { Injectable, Inject } from '@nestjs/common';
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
    ): Promise<PaginationResponseDto<ThreadResponseDto[]>> {
        const offset = (parseInt(page) - 1) * parseInt(per_page);
        const query = this.threadRepository.createQueryBuilder('t')
            .leftJoinAndSelect('t.moderator', 'moderator')
            .orderBy('t.created_at', 'DESC')
            .skip(offset)
            .take(parseInt(per_page));

        let filtersQueries: string[] = [];
        let filtersValues: object = {};

        const queryResult = await query.getMany();
        const dataWithCounters = await  Promise.all(queryResult.map(async (thread) => {
            const postTotal = await this.getPostsCount(thread);
            return {
                ...thread,
                postTotal,
            }
        }));
        const data = plainToInstance(ThreadResponseDto, dataWithCounters, { excludeExtraneousValues: false });

        const filters = { filtersQueries, filtersValues };
        return await this.sharedService.formatPagination<ThreadResponseDto>(page, per_page, data, this.threadRepository, filters);
    }

    async getById(id: number): Promise<Thread> {
        return await this.threadRepository.findOne({ where: { id } });
    }

    async update(id: number, threadData: PayloadThread) : Promise<Thread> {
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