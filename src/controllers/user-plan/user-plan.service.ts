import { Injectable } from '@nestjs/common';
import { UserPlanRepository } from '@/modules/database/repositories/userPlan.repository';
import { UserPlan } from '@/models/userPlan.entity';

@Injectable()
export class UserPlanService {
  constructor(private readonly userPlanRepository: UserPlanRepository) {}

  async create(userId: number, data: {
    career_id: number;
    name?: string;
    target_years: number;
    approved_subject_ids: number[];
    plan_snapshot: object;
  }): Promise<UserPlan> {
    return this.userPlanRepository.create({ user_id: userId, ...data });
  }

  async findAll(userId: number): Promise<UserPlan[]> {
    return this.userPlanRepository.findAllByUser(userId);
  }

  async findOne(id: number, userId: number): Promise<UserPlan> {
    return this.userPlanRepository.findById(id, userId);
  }

  async update(id: number, userId: number, data: {
    name?: string;
    target_years?: number;
    approved_subject_ids?: number[];
    plan_snapshot?: object;
  }): Promise<UserPlan> {
    return this.userPlanRepository.update(id, userId, data);
  }

  async delete(id: number, userId: number): Promise<void> {
    return this.userPlanRepository.delete(id, userId);
  }
}
