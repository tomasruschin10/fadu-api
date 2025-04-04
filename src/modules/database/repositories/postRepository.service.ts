import { Injectable, Inject } from '@nestjs/common';
import { Repository } from "typeorm";
import { Post } from 'src/models/post.entity';

@Injectable()
export class PostRepository {
    constructor(
        @Inject('POST_REPOSITORY')
        private postRepository: Repository<Post>,
    ) { }

}
