import { Injectable, Inject } from "@nestjs/common";
import { Repository, Between } from "typeorm";
import { UserEvent } from "../../../models/userEvent.entity";

@Injectable()
export class UserEventRepository {
  constructor(
    @Inject("USER_EVENT_REPOSITORY")
    private userEventRepository: Repository<UserEvent>,
  ) {}

  async findByUserFromDate(
    userId: number,
    fromDate: string,
  ): Promise<UserEvent[]> {
    return this.userEventRepository
      .createQueryBuilder("e")
      .where("e.user_id = :userId", { userId })
      .andWhere("e.event_date >= :fromDate", { fromDate })
      .orderBy("e.event_date", "ASC")
      .addOrderBy("e.event_time", "ASC")
      .getMany();
  }

  async findByUserInMonth(
    userId: number,
    year: number,
    month: number,
  ): Promise<UserEvent[]> {
    const start = `${year}-${String(month).padStart(2, "0")}-01`;
    const endDate = new Date(year, month, 0);
    const end = `${year}-${String(month).padStart(2, "0")}-${String(
      endDate.getDate(),
    ).padStart(2, "0")}`;
    return this.userEventRepository.find({
      where: {
        user_id: userId,
        event_date: Between(start, end),
      },
      order: { event_date: "ASC", event_time: "ASC" },
    });
  }

  async create(data: Partial<UserEvent>): Promise<UserEvent> {
    const entity = this.userEventRepository.create(data);
    return this.userEventRepository.save(entity);
  }

  async getByIdAndUser(id: number, userId: number): Promise<UserEvent | null> {
    return this.userEventRepository.findOne({
      where: { id, user_id: userId },
    });
  }

  async update(id: number, data: Partial<UserEvent>): Promise<UserEvent | null> {
    await this.userEventRepository.update(id, data);
    return this.userEventRepository.findOne({ where: { id } });
  }

  async delete(id: number): Promise<number> {
    const res = await this.userEventRepository.delete(id);
    return res.affected ?? 0;
  }
}
