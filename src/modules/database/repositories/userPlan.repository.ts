import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UserPlan } from '../../../models/userPlan.entity';

@Injectable()
export class UserPlanRepository {
  constructor(
    @Inject('USER_PLAN_REPOSITORY')
    private readonly repo: Repository<UserPlan>,
  ) {}

  async create(data: Partial<UserPlan>): Promise<UserPlan> {
    const plan = this.repo.create(data);
    return await this.repo.save(plan);
  }

  async findAllByUser(userId: number): Promise<UserPlan[]> {
    return await this.repo.find({
      where: { user_id: userId },
      relations: ['career'],
      order: { created_at: 'DESC' },
    });
  }

  async findById(id: number, userId: number): Promise<UserPlan> {
    const plan = await this.repo.findOne({
      where: { id, user_id: userId },
      relations: ['career'],
    });
    if (!plan) throw new HttpException('Plan not found', HttpStatus.NOT_FOUND);
    return plan;
  }

  async update(id: number, userId: number, data: Partial<UserPlan>): Promise<UserPlan> {
    const plan = await this.findById(id, userId);
    Object.assign(plan, data);
    return await this.repo.save(plan);
  }

  async delete(id: number, userId: number): Promise<void> {
    const plan = await this.findById(id, userId);
    await this.repo.delete(plan.id);
  }
}
