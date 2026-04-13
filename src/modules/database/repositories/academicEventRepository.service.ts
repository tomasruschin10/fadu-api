import { Injectable, Inject } from "@nestjs/common";
import { Repository, MoreThanOrEqual } from "typeorm";
import { AcademicEvent } from "../../../models/academicEvent.entity";

@Injectable()
export class AcademicEventRepository {
  constructor(
    @Inject("ACADEMIC_EVENT_REPOSITORY")
    private academicEventRepository: Repository<AcademicEvent>,
  ) {}

  async findByFacultyFromDate(
    facultyId: number,
    fromDate: string,
  ): Promise<AcademicEvent[]> {
    return this.academicEventRepository.find({
      where: {
        faculty_id: facultyId,
        start_date: MoreThanOrEqual(fromDate),
      },
      order: { start_date: "ASC" },
    });
  }

  async deleteByFaculty(facultyId: number): Promise<number> {
    const result = await this.academicEventRepository.delete({
      faculty_id: facultyId,
    });
    return result.affected ?? 0;
  }

  async bulkInsert(events: Partial<AcademicEvent>[]): Promise<AcademicEvent[]> {
    const entities = this.academicEventRepository.create(events);
    return this.academicEventRepository.save(entities);
  }
}
