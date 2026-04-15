import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { UserEventRepository } from "src/modules/database/repositories/userEventRepository.service";
import { UserEvent } from "src/models/userEvent.entity";
import {
  UserEventCreateDto,
  UserEventUpdateDto,
} from "./dto/UserEventDto.dto";

@Injectable()
export class UserEventService {
  constructor(
    private readonly userEventRepository: UserEventRepository,
  ) {}

  async list(userId: number, month?: number, year?: number): Promise<UserEvent[]> {
    if (month && year) {
      if (month < 1 || month > 12) {
        throw new BadRequestException("month must be 1-12");
      }
      return this.userEventRepository.findByUserInMonth(userId, year, month);
    }
    const today = new Date().toISOString().slice(0, 10);
    return this.userEventRepository.findByUserFromDate(userId, today);
  }

  async create(userId: number, data: UserEventCreateDto): Promise<UserEvent> {
    return this.userEventRepository.create({
      user_id: userId,
      title: data.title,
      type: data.type as UserEvent["type"],
      subject_id: data.subject_id ?? null,
      event_date: data.event_date,
      event_time: data.event_time ?? null,
      notes: data.notes ?? null,
    });
  }

  async update(
    userId: number,
    id: number,
    data: UserEventUpdateDto,
  ): Promise<UserEvent> {
    const existing = await this.userEventRepository.getByIdAndUser(id, userId);
    if (!existing) throw new NotFoundException("event not found");
    const patch: Partial<UserEvent> = { ...data } as any;
    const updated = await this.userEventRepository.update(id, patch);
    return updated!;
  }

  async remove(userId: number, id: number): Promise<{ statusCode: number; message: string }> {
    const existing = await this.userEventRepository.getByIdAndUser(id, userId);
    if (!existing) throw new NotFoundException("event not found");
    await this.userEventRepository.delete(id);
    return { statusCode: 200, message: "removed" };
  }
}
