import { Injectable, Logger } from '@nestjs/common';
import { EventRepository } from 'src/modules/database/repositories/eventRepository.service';
import { PayloadEvent } from './interfaces/event.interface';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { EventResponseDto } from './dto/event-response.dto';
import { CareerRepository } from 'src/modules/database/repositories/careerRepository.service';

@Injectable()
export class EventsService {
  private readonly logger = new Logger(EventsService.name);

  constructor(
    private readonly eventsRepository: EventRepository,
    private readonly careerRepository: CareerRepository,
  ) {}

  private logInfo(method: string, message: string, data?: any) {
    const logMessage = `
[INFO] ${method}
${message}
${data ? `Data: ${JSON.stringify(data, null, 2)}` : ''}
----------------------------------------`;
    this.logger.log(logMessage);
  }

  private logError(method: string, message: string, error: any, data?: any) {
    const logMessage = `
[ERROR] ${method}
${message}
${data ? `Data: ${JSON.stringify(data, null, 2)}` : ''}
Error: ${error.message}
Stack: ${error.stack}
----------------------------------------`;
    this.logger.error(logMessage);
  }
  async getAllEvents(page: string, per_page: string, facultyId: number | null, career_id?: number): Promise<PaginationResponseDto> {
    this.logInfo('getAllEvents', 'Getting all events', { page, per_page, career_id });
    try {
      const result = await this.eventsRepository.getAllEvents(page, per_page, facultyId, career_id);
      this.logInfo('getAllEvents', `Successfully retrieved ${result.data.length} events`);
      return result;
    } catch (error) {
      this.logError('getAllEvents', 'Error getting all events', error, { page, per_page, career_id });
      throw error;
    }
  }

  async getEventById(id: number): Promise<EventResponseDto> {
    this.logInfo('getEventById', `Getting event by ID: ${id}`);
    try {
      const event = await this.eventsRepository.getEventById(id);
      this.logInfo('getEventById', `Successfully retrieved event with ID: ${id}`);
      return event;
    } catch (error) {
      this.logError('getEventById', `Error getting event by ID ${id}`, error);
      throw error;
    }
  }

  async createEvent(eventData: PayloadEvent): Promise<EventResponseDto> {
    this.logInfo('createEvent', 'Creating new event', eventData);
    try {
      if (eventData.careerId) {
        await this.careerRepository.getById(eventData.careerId);
      }
      const createdEvent = await this.eventsRepository.createEvent(eventData);
      this.logInfo('createEvent', `Successfully created event with ID: ${createdEvent.id}`);
      return createdEvent;
    } catch (error) {
      this.logError('createEvent', 'Error creating event', error, eventData);
      throw error;
    }
  }

  async updateEvent(id: number, eventData: PayloadEvent): Promise<EventResponseDto> {
    this.logInfo('updateEvent', `Updating event with ID ${id}`, eventData);
    try {
      if (eventData.careerId) {
        await this.careerRepository.getById(eventData.careerId);
      }
      const updatedEvent = await this.eventsRepository.updateEvent(id, eventData);
      this.logInfo('updateEvent', `Successfully updated event with ID: ${id}`);
      return updatedEvent;
    } catch (error) {
      this.logError('updateEvent', `Error updating event with ID ${id}`, error, eventData);
      throw error;
    }
  }

  async deleteEvent(id: number): Promise<EventResponseDto> {
    this.logInfo('deleteEvent', `Deleting event with ID: ${id}`);
    try {
      const deletedEvent = await this.eventsRepository.deleteEvent(id);
      this.logInfo('deleteEvent', `Successfully deleted event with ID: ${id}`);
      return deletedEvent;
    } catch (error) {
      this.logError('deleteEvent', `Error deleting event with ID ${id}`, error);
      throw error;
    }
  }

  async getEventsByCareer(careerId: number, strictSearch: boolean = false): Promise<EventResponseDto[]> {
    this.logInfo('getEventsByCareer', 'Getting events by career', { careerId, strictSearch });
    try {
      const events = await this.eventsRepository.getEventsByCareer(careerId, strictSearch);
      this.logInfo('getEventsByCareer', `Successfully retrieved ${events.length} events for career ID: ${careerId}`);
      return events;
    } catch (error) {
      this.logError('getEventsByCareer', `Error getting events by career ID ${careerId}`, error, { careerId, strictSearch });
      throw error;
    }
  }

  async getUpcomingEvents(limit: number = 5, career_id: number, faculty_id: number | null): Promise<EventResponseDto[]> {
    this.logInfo('getUpcomingEvents', 'Getting upcoming events', { limit, career_id });
    try {
      const events = await this.eventsRepository.getUpcomingEvents(limit, career_id, faculty_id);
      this.logInfo('getUpcomingEvents', `Successfully retrieved ${events.length} upcoming events`);
      return events;
    } catch (error) {
      this.logError('getUpcomingEvents', 'Error getting upcoming events', error, { limit, career_id });
      throw error;
    }
  }
}



