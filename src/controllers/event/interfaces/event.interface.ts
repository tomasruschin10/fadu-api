import { Event } from "src/models/event.entity";

export type PayloadEvent = Omit<Event, 'id' | 'createdAt' | 'updatedAt' | 'career'> & { careerId: number };