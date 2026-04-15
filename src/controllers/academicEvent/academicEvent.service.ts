import { Injectable } from "@nestjs/common";
import { AcademicEventRepository } from "src/modules/database/repositories/academicEventRepository.service";
import { UserEventRepository } from "src/modules/database/repositories/userEventRepository.service";
import { AcademicEvent } from "src/models/academicEvent.entity";

export type CalendarEvent = {
  id: number;
  title: string;
  event_type: string;
  start_date: string;
  end_date: string | null;
  description: string | null;
  source: "academic" | "personal";
  subject_id?: number | null;
  event_time?: string | null;
};

@Injectable()
export class AcademicEventService {
  constructor(
    private readonly academicEventRepository: AcademicEventRepository,
    private readonly userEventRepository: UserEventRepository,
  ) {}

  async getByFaculty(
    facultyId: number,
    from?: string,
  ): Promise<AcademicEvent[]> {
    const fromDate =
      from && /^\d{4}-\d{2}-\d{2}$/.test(from)
        ? from
        : new Date().toISOString().slice(0, 10);
    return this.academicEventRepository.findByFacultyFromDate(
      facultyId,
      fromDate,
    );
  }

  async getByFacultyWithPersonal(
    facultyId: number,
    userId: number | null,
    from?: string,
  ): Promise<CalendarEvent[]> {
    const fromDate =
      from && /^\d{4}-\d{2}-\d{2}$/.test(from)
        ? from
        : new Date().toISOString().slice(0, 10);

    const [academic, personal] = await Promise.all([
      this.academicEventRepository.findByFacultyFromDate(facultyId, fromDate),
      userId
        ? this.userEventRepository.findByUserFromDate(userId, fromDate)
        : Promise.resolve([]),
    ]);

    const academicMapped: CalendarEvent[] = academic.map((ev) => ({
      id: ev.id,
      title: ev.title,
      event_type: ev.event_type,
      start_date:
        typeof ev.start_date === "string"
          ? ev.start_date
          : (ev.start_date as any)?.toISOString?.().slice(0, 10) ?? "",
      end_date:
        ev.end_date == null
          ? null
          : typeof ev.end_date === "string"
          ? ev.end_date
          : (ev.end_date as any)?.toISOString?.().slice(0, 10) ?? null,
      description: ev.description,
      source: "academic",
    }));

    const personalMapped: CalendarEvent[] = personal.map((ev: any) => ({
      id: ev.id,
      title: ev.title,
      event_type: ev.type,
      start_date:
        typeof ev.event_date === "string"
          ? ev.event_date
          : ev.event_date?.toISOString?.().slice(0, 10) ?? "",
      end_date: null,
      description: ev.notes,
      source: "personal",
      subject_id: ev.subject_id,
      event_time: ev.event_time,
    }));

    return [...academicMapped, ...personalMapped].sort((a, b) =>
      a.start_date < b.start_date ? -1 : a.start_date > b.start_date ? 1 : 0,
    );
  }
}
