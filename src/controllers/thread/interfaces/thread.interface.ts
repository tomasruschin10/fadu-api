import { Thread } from "src/models/thread.entity";

export type PayloadThread = Pick<Thread, 'name' | 'description'>;