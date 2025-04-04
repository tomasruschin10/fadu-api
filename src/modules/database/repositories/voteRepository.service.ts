import { Injectable, Inject } from '@nestjs/common';
import { Repository } from "typeorm";
import { Vote } from 'src/models/vote.entity';
import { Moment } from 'moment';

@Injectable()
export class VoteRepository {
    constructor(
        @Inject('VOTE_REPOSITORY')
        private voteRepository: Repository<Vote>,
    ) { }

    async create(voteData: Partial<Vote>): Promise<Vote> {
        const vote = this.voteRepository.create(voteData);
        return await this.voteRepository.save(vote);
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

    async update(id: number, voteData: Partial<Vote>): Promise<Vote> {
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