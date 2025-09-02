import { Image } from "src/models/image.entity";
import { Post } from "src/models/post.entity";

export type PayloadPost = Pick<Post, 'title' | 'content' | 'thread_id' | 'user_id' | 'faculty_id'> & { image_id?: number, image?: Image };

export type PostWithCounters = Omit<Post, 'commentsCount' | 'votesCount'> & { commentsTotal?: number, votesTotal?: number };