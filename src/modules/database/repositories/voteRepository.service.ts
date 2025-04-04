import { Injectable, Inject } from '@nestjs/common';
import { Repository } from "typeorm";
import { Post } from 'src/models/post.entity';
import { Vote } from 'src/models/vote.entity';

@Injectable()
export class VoteRepository {
    constructor(
        @Inject('VOTE_REPOSITORY')
        private postRepository: Repository<Vote>,
    ) { }

}