import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Opinion } from '../../models/opinion.entity';
import { Offer } from '../../models/offer.entity';
import { Promotion } from '../../models/promotion.entity';
import { User } from '../../models/user.entity';

@Injectable()
export class StatisticsService {
  constructor(
    @InjectRepository(Opinion)
    private readonly opinionRepository: Repository<Opinion>,
    @InjectRepository(Offer)
    private readonly offerRepository: Repository<Offer>,
    @InjectRepository(Promotion)
    private readonly promotionRepository: Repository<Promotion>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async getDashboardStats() {
    const now = new Date();
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Opiniones nuevas en las últimas 24 horas (todas las facultades)
    const newOpinions = await this.opinionRepository
      .createQueryBuilder('o')
      .where('o.created_at >= :oneDayAgo', { oneDayAgo })
      .getCount();

    // Descuentos activos (promotions con fecha vigente)
    const activeDiscounts = await this.promotionRepository
      .createQueryBuilder('p')
      .where('p.start_date <= :now', { now })
      .andWhere('p.end_date >= :now', { now })
      .getCount();

    // Ofertas laborales nuevas en las últimas 24 horas
    const newJobOffers = await this.offerRepository
      .createQueryBuilder('o')
      .where('o.created_at >= :oneDayAgo', { oneDayAgo })
      .andWhere('o.approved = true')
      .getCount();

    // Nuevos usuarios en los últimos 30 días
    const newUsers = await this.userRepository
      .createQueryBuilder('u')
      .where('u.created_at >= :thirtyDaysAgo', { thirtyDaysAgo })
      .getCount();

    return {
      newOpinions,
      activeDiscounts,
      newJobOffers,
      newUsers,
      timestamp: new Date(),
      period: {
        opinions: 'Last 24 hours',
        discounts: 'Active now',
        jobOffers: 'Last 24 hours',
        users: 'Last 30 days',
      },
    };
  }

  async getDashboardStatsByFaculty(facultyId: number) {
    const now = new Date();
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Opiniones nuevas por facultad
    const newOpinionsByFaculty = await this.opinionRepository
      .createQueryBuilder('o')
      .innerJoin('o.student', 's')
      .where('s.faculty_id = :facultyId', { facultyId })
      .andWhere('o.created_at >= :oneDayAgo', { oneDayAgo })
      .getCount();

    // Nuevos usuarios en esa facultad
    const newUsersByFaculty = await this.userRepository
      .createQueryBuilder('u')
      .where('u.faculty_id = :facultyId', { facultyId })
      .andWhere('u.created_at >= :thirtyDaysAgo', { thirtyDaysAgo })
      .getCount();

    return {
      facultyId,
      newOpinions: newOpinionsByFaculty,
      newUsers: newUsersByFaculty,
      timestamp: new Date(),
    };
  }
}
