import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { MoreThanOrEqual, Repository } from "typeorm";
import * as moment from 'moment-timezone';
import { Event } from 'src/models/event.entity';
import { EventResponseDto } from 'src/controllers/event/dto/event-response.dto';
import { PayloadEvent } from 'src/interfaces/event.interface';
import { SharedService } from 'src/modules/shared/shared.service';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class EventRepository {
    constructor(
        @Inject('EVENT_REPOSITORY')
        private eventRepository: Repository<Event>,
        private sharedService: SharedService
    ) { }

  async getAllEvents() {
    const events = await this.eventRepository.find();
    return plainToInstance(EventResponseDto, events);
  }

  async getEventById(id: number) {
    const event = await this.eventRepository.findOne(id, { relations: ['subject'] });
    if (!event) {
      throw new HttpException('Event not found', HttpStatus.NOT_FOUND);
    }
    return plainToInstance(EventResponseDto, event);
  }

  async createEvent(eventData:PayloadEvent) {
    await this.eventRepository.save(eventData);
    return plainToInstance(EventResponseDto, eventData);
  }

  async updateEvent(id: number, eventData: PayloadEvent) {
    const event = await this.eventRepository.findOne(id);
    if (!event) {
      throw new HttpException('Event not found', HttpStatus.NOT_FOUND);
    }
    await this.sharedService.updateObject(event, eventData);
    return plainToInstance(EventResponseDto, event);
  }

  async deleteEvent(id: number) {
    const event = await this.eventRepository.findOne(id);
    if (!event) {
      throw new HttpException('Event not found', HttpStatus.NOT_FOUND);
    }
    await this.eventRepository.remove(event);
    return plainToInstance(EventResponseDto, event);
  }

  async getEventsBySubject(subjectId: number, strictSearch: boolean = false): Promise<EventResponseDto[]> {
    const whereCondition = strictSearch
      ? { subject: { id: subjectId } }
      : [
          { subject: { id: subjectId } },
          { subject: null }
        ];

    const events = await this.eventRepository.find({
      where: whereCondition,
      relations: ['subject']
    });

    return plainToInstance(EventResponseDto, events);
  }

  async getupcomingEvents(limit: number = 5, subject_id: number): Promise<EventResponseDto[]> {
    const currentDateBuenosAires = moment().tz('America/Argentina/Buenos_Aires').toDate();
    const events = await this.eventRepository.find({
      where: [
        { date: MoreThanOrEqual(currentDateBuenosAires), subject: { id: subject_id } },
        { date: MoreThanOrEqual(currentDateBuenosAires), subject: null }
      ],
      take: limit,
      order: { date: 'ASC' },
      relations: ['subject']
    });

    return plainToInstance(EventResponseDto, events);
  }
}
