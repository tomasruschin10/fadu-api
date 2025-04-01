import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { MoreThanOrEqual, Repository } from "typeorm";
import * as moment from 'moment-timezone';
import { Event } from 'src/models/event.entity';
import { EventResponseDto } from 'src/controllers/event/dto/event-response.dto';
import { PayloadEvent } from 'src/interfaces/event.interface';
import { SharedService } from 'src/modules/shared/shared.service';
import { plainToInstance } from 'class-transformer';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';

@Injectable()
export class EventRepository {
    constructor(
        @Inject('EVENT_REPOSITORY')
        private eventRepository: Repository<Event>,
        private sharedService: SharedService
    ) { }

  async getAllEvents(
      page: string,
      per_page: string,
      subject_id?: number,
  ): Promise<PaginationResponseDto> {
      const offset = (parseInt(page) - 1) * parseInt(per_page);
      const query = this.eventRepository.createQueryBuilder('e')
          .leftJoinAndSelect('e.subject', 'subject')
          .orderBy('e.date', 'DESC')
          .skip(offset)
          .take(parseInt(per_page));

      let filtersQueries: string[] = [];
      let filtersValues: object = {};

      if (subject_id) {
          filtersQueries.push('e.subject = :subjectId')
          filtersValues['subjectId'] = subject_id;

          query.where(filtersQueries.join(' AND '), filtersValues)
      }

      const queryResult = await query.getMany();
      const data = plainToInstance(EventResponseDto, queryResult);

      const filters = { filtersQueries, filtersValues };
      return await this.sharedService.formatPagination(page, per_page, data, this.eventRepository, filters);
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

  async getUpcomingEvents(limit: number = 5, subject_id: number): Promise<EventResponseDto[]> {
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
