import { Injectable, Inject } from '@nestjs/common';
import { Repository } from "typeorm";
import { Thread } from 'src/models/thread.entity';
import { PayloadThread } from 'src/controllers/thread/interfaces/thread.interface';

@Injectable()
export class ThreadRepository {
    constructor(
        @Inject('THREAD_REPOSITORY')
        private threadRepository: Repository<Thread>,
    ) { }

    async create(threadData: PayloadThread): Promise<Thread> {
        const thread = this.threadRepository.create(threadData);
        return await this.threadRepository.save(thread);
    }

    async getAll(): Promise<Thread[]> {
        return await this.threadRepository.find();
    }

    async getById(id: number): Promise<Thread> {
        return await this.threadRepository.findOne({ where: { id } });
    }

    async update(id: number, threadData: Partial<Thread>): Promise<Thread> {
        await this.threadRepository.update(id, threadData);
        return await this.getById(id);
    }

    async delete(id: number): Promise<void> {
        await this.threadRepository.delete(id);
    }
}