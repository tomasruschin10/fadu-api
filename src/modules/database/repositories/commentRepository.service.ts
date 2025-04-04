import { Injectable, Inject } from '@nestjs/common';
import { Repository } from "typeorm";
import { Comment } from 'src/models/comment.entity';

@Injectable()
export class CommentRepository {
    constructor(
        @Inject('COMMENT_REPOSITORY')
        private commentRepository: Repository<Comment>,
    ) { }

}