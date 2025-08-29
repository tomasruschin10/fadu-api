import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { MoreThanOrEqual, Repository } from "typeorm";
import * as moment from 'moment-timezone';
import { Event } from 'src/models/event.entity';
import { EventResponseDto } from 'src/controllers/event/dto/event-response.dto';
import { PayloadEvent } from 'src/controllers/event/interfaces/event.interface';
import { SharedService } from 'src/modules/shared/shared.service';
import { plainToInstance } from 'class-transformer';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { CareerRepository } from './careerRepository.service';
import { Career } from 'src/models/career.entity';

@Injectable()
export class EventRepository {
    constructor(
        @Inject('EVENT_REPOSITORY')
        private eventRepository: Repository<Event>,
        private sharedService: SharedService,
        private careerRepository: CareerRepository, // If needed to query related Career entity
    ) { }

  async getAllEvents(
      page: string,
      per_page: string,
      faculty_id: number | null,
      career_id?: number,
  ): Promise<PaginationResponseDto> {
      const offset = (parseInt(page) - 1) * parseInt(per_page);
      const query = this.eventRepository.createQueryBuilder('e')
          .leftJoinAndSelect('e.career', 'career')
          .orderBy('e.date', 'DESC')
          .skip(offset)
          .take(parseInt(per_page));

      let filtersQueries: string[] = [];
      let filtersValues: object = {};

      if (career_id) {
          filtersQueries.push('e.career = :careerId')
          filtersValues['careerId'] = career_id;

          query.where(filtersQueries.join(' AND '), filtersValues)
      }

      if (faculty_id) {
          filtersQueries.push('e.faculty_id = :facultyId')
          filtersValues['facultyId'] = faculty_id;
      }

      const queryResult = await query.getMany();
      const data = plainToInstance(EventResponseDto, queryResult);

      const filters = { filtersQueries, filtersValues };
      return await this.sharedService.formatPagination(page, per_page, data, this.eventRepository, filters);
  }

  async getEventById(id: number) {
    const event = await this.eventRepository.findOne(id, { relations: ['career'] });
    if (!event) {
      throw new HttpException('Event not found', HttpStatus.NOT_FOUND);
    }
    return plainToInstance(EventResponseDto, event);
  }

  async createEvent(eventData: PayloadEvent) {
    let event = new Event();

    // Copiamos todos los campos excepto careerId
    Object.assign(event, {...eventData, career: null });

    // Si hay un careerId, buscamos la carrera correspondiente
    if (eventData.careerId) {
      const career = await this.careerRepository.getById(eventData.careerId) as Career;
      event.career = career;
    }

    await this.eventRepository.save(event);

    // Cargamos la relación career para el DTO de respuesta
    if (event.career) {
      event = await this.eventRepository.findOne(event.id, { relations: ['career'] });
    }

    return plainToInstance(EventResponseDto, event);
  }

  async updateEvent(id: number, eventData: PayloadEvent) {
    const event = await this.eventRepository.findOne(id, { relations: ['career'] });

    if (!event) {
      throw new HttpException('Event not found', HttpStatus.NOT_FOUND);
    }

    Object.assign(event, {...eventData, career: null });

    if (eventData.careerId) {
      const career = await this.careerRepository.getById(eventData.careerId) as Career;
      event.career = career;
    }

    await this.eventRepository.save(event);
    const updatedEvent = await this.eventRepository.findOne(id, { relations: ['career'] });
    return plainToInstance(EventResponseDto, updatedEvent);
  }


  async deleteEvent(id: number) {
    const event = await this.eventRepository.findOne(id);
    if (!event) {
      throw new HttpException('Event not found', HttpStatus.NOT_FOUND);
    }
    await this.eventRepository.remove(event);
    return plainToInstance(EventResponseDto, event);
  }

  async getEventsByCareer(careerId: number, strictSearch: boolean = false): Promise<EventResponseDto[]> {
    const whereCondition = strictSearch
      ? { career: { id: careerId } }
      : [
          { career: { id: careerId } },
          { career: null }
        ];

    const events = await this.eventRepository.find({
      where: whereCondition,
      relations: ['career']
    });

    return plainToInstance(EventResponseDto, events);
  }

  async getUpcomingEvents(limit: number = 5, career_id: number, faculty_id: number | null): Promise<EventResponseDto[]> {
    const currentDateBuenosAires = moment().tz('America/Argentina/Buenos_Aires').toDate();
    const events = await this.eventRepository.find({
      where: [
        { date: MoreThanOrEqual(currentDateBuenosAires), career: { id: career_id }, faculty_id: faculty_id },
        { date: MoreThanOrEqual(currentDateBuenosAires), career: null, faculty_id: faculty_id  },
      ],
      take: limit,
      order: { date: 'ASC' },
      relations: ['career']
    });

    return plainToInstance(EventResponseDto, events);
  }
}
