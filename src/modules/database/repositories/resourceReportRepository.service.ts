import { Injectable, Inject } from '@nestjs/common';
import { Repository } from 'typeorm';
import { ResourceReport } from '../../../models/resourceReport.entity';

@Injectable()
export class ResourceReportRepository {
  constructor(
    @Inject('RESOURCE_REPORT_REPOSITORY')
    private repo: Repository<ResourceReport>,
  ) {}

  async create(resourceId: number, userId: number, reason: string): Promise<ResourceReport> {
    const entity = this.repo.create({ resource_id: resourceId, user_id: userId, reason });
    return this.repo.save(entity);
  }

  async findByResourceAndUser(resourceId: number, userId: number): Promise<ResourceReport | null> {
    return this.repo.findOne({ where: { resource_id: resourceId, user_id: userId } });
  }

  async countByResourceId(resourceId: number): Promise<number> {
    return this.repo.count({ where: { resource_id: resourceId } });
  }

  async listAggregated(): Promise<Array<{ resource_id: number; count: number; reasons: string; last_at: Date }>> {
    const raw = await this.repo
      .createQueryBuilder('r')
      .select('r.resource_id', 'resource_id')
      .addSelect('COUNT(*)', 'count')
      .addSelect('GROUP_CONCAT(DISTINCT r.reason)', 'reasons')
      .addSelect('MAX(r.created_at)', 'last_at')
      .groupBy('r.resource_id')
      .orderBy('last_at', 'DESC')
      .getRawMany();

    return raw.map((r) => ({
      resource_id: Number(r.resource_id),
      count: Number(r.count),
      reasons: r.reasons,
      last_at: r.last_at,
    }));
  }

  async deleteByResourceId(resourceId: number): Promise<number> {
    const res = await this.repo.delete({ resource_id: resourceId });
    return res.affected ?? 0;
  }
}
