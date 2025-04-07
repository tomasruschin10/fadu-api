import { Comment } from "src/models/comment.entity";

export type PayloadComment = Pick<Comment, 'content' | 'post_id' | 'user_id' >