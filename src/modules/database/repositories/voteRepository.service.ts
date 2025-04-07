import { Injectable, Inject } from '@nestjs/common';
import { Repository } from "typeorm";
import { Vote } from 'src/models/vote.entity';
import { PayloadVote } from 'src/controllers/vote/interfaces/vote.interface';
import { Post } from 'src/models/post.entity';
import { User } from 'src/models/user.entity';
import { UserRepository } from './userRepository.service';
import { PostRepository } from './postRepository.service';

@Injectable()
export class VoteRepository {
    constructor(
        @Inject('VOTE_REPOSITORY')
        private voteRepository: Repository<Vote>,
        private userRepository: UserRepository,
        private postRepository: PostRepository,
    ) { }

    async create(voteData: PayloadVote): Promise<Vote> {
        const post = await this.postRepository.getById(voteData.post_id);
        const user = await this.userRepository.findById(voteData.user_id);
        const newVote = this.voteRepository.create({...voteData, user, post });
        await this.voteRepository.save(newVote);

        return await this.getById(newVote.id);
    }

    async getAll(): Promise<Vote[]> {
        return await this.voteRepository.find({
            relations: ['user', 'post']
        });
    }

    async getById(id: number): Promise<Vote> {
        return await this.voteRepository.findOne({
            where: { id },
            relations: ['user', 'post']
        });
    }

    async update(id: number, voteData: PayloadVote): Promise<Vote> {
        await this.voteRepository.update(id, voteData);
        return await this.getById(id);
    }

    async delete(id: number): Promise<void> {
        await this.voteRepository.delete(id);
    }

    async getVotesByPostId(postId: number): Promise<Vote[]> {
        return await this.voteRepository.find({
            where: { post_id: postId },
            relations: ['user']
        });
    }

    async getVotesByUserId(userId: number): Promise<Vote[]> {
        return await this.voteRepository.find({
            where: { user_id: userId },
            relations: ['post']
        });
    }

    async getUserVoteForPost(userId: number, postId: number): Promise<Vote | undefined> {
        return await this.voteRepository.findOne({
            where: { user_id: userId, post_id: postId }
        });
    }

}