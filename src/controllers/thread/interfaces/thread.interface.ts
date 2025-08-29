import { Thread } from "src/models/thread.entity";

export type PayloadThread = Pick<Thread, 'name' | 'description' | 'user_id' | 'career_id' | 'image_id' | 'faculty_id'>;

export type ThreadWithCounters = Omit<Thread, 'postsCount'> & { postTotal?: number };