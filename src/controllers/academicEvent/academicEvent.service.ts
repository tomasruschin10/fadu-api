import { Injectable } from "@nestjs/common";
import { AcademicEventRepository } from "src/modules/database/repositories/academicEventRepository.service";
import { AcademicEvent } from "src/models/academicEvent.entity";

@Injectable()
export class AcademicEventService {
  constructor(
    private readonly academicEventRepository: AcademicEventRepository,
  ) {}

  async getByFaculty(
    facultyId: number,
    from?: string,
  ): Promise<AcademicEvent[]> {
    const fromDate = from && /^\d{4}-\d{2}-\d{2}$/.test(from)
      ? from
      : new Date().toISOString().slice(0, 10);
    return this.academicEventRepository.findByFacultyFromDate(
      facultyId,
      fromDate,
    );
  }
}
