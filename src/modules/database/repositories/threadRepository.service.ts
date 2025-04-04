import { Injectable, Inject } from '@nestjs/common';
import { Repository } from "typeorm";
import { Post } from 'src/models/post.entity';
import { Thread } from 'src/models/thread.entity';

@Injectable()
export class ThreadRepository {
    constructor(
        @Inject('THREAD_REPOSITORY')
        private threadRepository: Repository<Thread>,
    ) { }

}