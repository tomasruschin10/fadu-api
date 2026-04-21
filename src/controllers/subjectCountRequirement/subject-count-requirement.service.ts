import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { SubjectCountRequirement } from 'src/models/subjectCountRequirement.entity';
import { UserSubject } from 'src/models/userSubject.entity';

@Injectable()
export class SubjectCountRequirementService {
  constructor(
    @Inject('SUBJECT_COUNT_REQUIREMENT_REPOSITORY')
    private readonly repo: Repository<SubjectCountRequirement>,
    @Inject('USER_SUBJECT_REPOSITORY')
    private readonly userSubjectRepo: Repository<UserSubject>,
    @Inject('SUBJECT_REPOSITORY')
    private readonly subjectRepo: Repository<any>,
  ) {}

  async listBySubject(subjectId: number): Promise<SubjectCountRequirement[]> {
    return this.repo.find({ where: { subject_id: subjectId }, relations: ['category'] });
  }

  async listByCareer(careerId: number): Promise<SubjectCountRequirement[]> {
    const subjects = await this.subjectRepo
      .createQueryBuilder('s')
      .innerJoin('s.subjectCategory', 'sc')
      .where('sc.career_id = :careerId', { careerId })
      .select('s.id')
      .getMany();

    if (subjects.length === 0) return [];

    return this.repo
      .createQueryBuilder('r')
      .leftJoinAndSelect('r.category', 'cat')
      .where('r.subject_id IN (:...ids)', { ids: subjects.map((s) => s.id) })
      .getMany();
  }

  async create(data: {
    subject_id: number;
    type?: 'min_count';
    quantity: number;
    scope: 'career' | 'category' | 'any';
    category_id?: number;
    description?: string;
  }): Promise<SubjectCountRequirement> {
    const req = this.repo.create({
      subject_id: data.subject_id,
      type: data.type || 'min_count',
      quantity: data.quantity,
      scope: data.scope,
      category_id: data.category_id || null,
      description: data.description || null,
    });
    return this.repo.save(req);
  }

  async update(
    id: number,
    data: Partial<{ quantity: number; scope: string; category_id: number; description: string }>,
  ): Promise<SubjectCountRequirement> {
    const req = await this.repo.findOne({ where: { id } });
    if (!req) throw new NotFoundException('Requirement not found');
    Object.assign(req, data);
    return this.repo.save(req);
  }

  async remove(id: number): Promise<void> {
    const req = await this.repo.findOne({ where: { id } });
    if (!req) throw new NotFoundException('Requirement not found');
    await this.repo.remove(req);
  }

  async checkUserMeets(
    userId: number,
    subjectId: number,
  ): Promise<{ met: boolean; requirements: { id: number; met: boolean; have: number; need: number }[] }> {
    const requirements = await this.repo.find({ where: { subject_id: subjectId } });
    if (requirements.length === 0) return { met: true, requirements: [] };

    const userSubjects = await this.userSubjectRepo.find({
      where: { user_id: userId },
      relations: ['subject'],
    });

    const approvedSubjects = userSubjects.filter((us) => us.score && us.score >= 4);

    const results = [];
    let allMet = true;

    for (const req of requirements) {
      let have = 0;

      if (req.type === 'min_credits') {
        const filtered = req.scope === 'career' || req.scope === 'any'
          ? approvedSubjects
          : approvedSubjects.filter((us) => {
              const catIds: number[] = (req as any).category_ids?.length > 0
                ? (req as any).category_ids : req.category_id ? [req.category_id] : [];
              return catIds.length === 0 || new Set(catIds).has(us.subject?.subject_category_id);
            });
        have = filtered.reduce((sum, us) => sum + (us.subject?.points || 0), 0);
      } else {
        if (req.scope === 'any' || req.scope === 'career') {
          have = approvedSubjects.length;
        } else if (req.scope === 'category') {
          const catIds: number[] = (req as any).category_ids?.length > 0
            ? (req as any).category_ids : req.category_id ? [req.category_id] : [];
          const catSet = new Set(catIds);
          have = approvedSubjects.filter(
            (us) => us.subject?.subject_category_id && catSet.has(us.subject.subject_category_id),
          ).length;
        }
      }

      const met = have >= req.quantity;
      if (!met) allMet = false;
      results.push({ id: req.id, met, have, need: req.quantity });
    }

    return { met: allMet, requirements: results };
  }
}
