import { Thread } from "src/models/thread.entity";

export type PayloadThread = Pick<Thread, 'name' | 'description' | 'user_id'>;

export type ThreadWithCounters = Omit<Thread, 'postsCount'> & { postsTotal?: number };