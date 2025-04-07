import { Vote } from "src/models/vote.entity";

export type PayloadVote = Pick<Vote, 'post_id' | 'user_id' | 'vote_type'>;