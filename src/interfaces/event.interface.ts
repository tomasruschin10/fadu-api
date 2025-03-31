import { Event } from "src/models/event.entity";

export type PayloadEvent = Omit<Event, 'id' | 'createdAt' | 'updatedAt' | 'subject'> & { subjectId: number };