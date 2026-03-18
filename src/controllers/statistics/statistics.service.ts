import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Opinion } from "../../models/opinion.entity";
import { Offer } from "../../models/offer.entity";
import { Promotion } from "../../models/promotion.entity";
import { User } from "../../models/user.entity";
import { Advertisement } from "@/models/advertisement.entity";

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
    @InjectRepository(Advertisement)
    private readonly advertisementRepository: Repository<Advertisement>,
  ) {}

  async getDashboardStats() {
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const newOpinions = await this.opinionRepository
      .createQueryBuilder("o")
      .where("o.created_at >= :sevenDaysAgo", { sevenDaysAgo })
      .getCount();

    const activeDiscounts = await this.advertisementRepository
      .createQueryBuilder("p")
      .where("p.start_date <= :now", { now })
      .andWhere("p.end_date >= :now", { now })
      .getCount();

    const newJobOffers = await this.offerRepository
      .createQueryBuilder("o")
      .where("o.created_at >= :sevenDaysAgo", { sevenDaysAgo })
      .andWhere("o.approved = true")
      .getCount();

    const newUsers = await this.userRepository
      .createQueryBuilder("u")
      .where("u.created_at >= :thirtyDaysAgo", { thirtyDaysAgo })
      .getCount();

    return {
      newOpinions,
      activeDiscounts,
      newJobOffers,
      newUsers,
      timestamp: new Date(),
      period: {
        opinions: "Last 7 days",
        discounts: "Active now",
        jobOffers: "Last 7 days",
        users: "Last 30 days",
      },
    };
  }

  async getDashboardStatsByFaculty(facultyId: number) {
    const now = new Date();
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Opiniones nuevas por facultad
    const newOpinionsByFaculty = await this.opinionRepository
      .createQueryBuilder("o")
      .innerJoin("o.student", "s")
      .where("s.faculty_id = :facultyId", { facultyId })
      .andWhere("o.created_at >= :oneDayAgo", { oneDayAgo })
      .getCount();

    // Nuevos usuarios en esa facultad
    const newUsersByFaculty = await this.userRepository
      .createQueryBuilder("u")
      .where("u.faculty_id = :facultyId", { facultyId })
      .andWhere("u.created_at >= :thirtyDaysAgo", { thirtyDaysAgo })
      .getCount();

    return {
      facultyId,
      newOpinions: newOpinionsByFaculty,
      newUsers: newUsersByFaculty,
      timestamp: new Date(),
    };
  }
}
