import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Opinion } from "../../models/opinion.entity";
import { Offer } from "../../models/offer.entity";
import { User } from "../../models/user.entity";
import { Advertisement } from "@/models/advertisement.entity";
import { Activity } from "../../models/activity.entity";
import { UserSubject } from "../../models/userSubject.entity";
import { Resource } from "../../models/resource.entity";
import { Career } from "../../models/career.entity";
import { Faculty } from "../../models/faculty.entity";
import { Subject } from "../../models/subject.entity";
import { PaidBanner } from "@/models/paidBanner.entity";
import { UserInteraction } from "../../models/userInteraction.entity";

type CacheEntry = { data: any; expiresAt: number };

@Injectable()
export class StatisticsService {
  private cache = new Map<string, CacheEntry>();
  private readonly CACHE_TTL_MS = 5 * 60 * 1000;

  constructor(
    @InjectRepository(Opinion)
    private readonly opinionRepository: Repository<Opinion>,
    @InjectRepository(Offer)
    private readonly offerRepository: Repository<Offer>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Advertisement)
    private readonly advertisementRepository: Repository<Advertisement>,
    @InjectRepository(Activity)
    private readonly activityRepository: Repository<Activity>,
    @InjectRepository(UserSubject)
    private readonly userSubjectRepository: Repository<UserSubject>,
    @InjectRepository(Resource)
    private readonly resourceRepository: Repository<Resource>,
    @InjectRepository(Career)
    private readonly careerRepository: Repository<Career>,
    @InjectRepository(Faculty)
    private readonly facultyRepository: Repository<Faculty>,
    @InjectRepository(Subject)
    private readonly subjectRepository: Repository<Subject>,
    @InjectRepository(PaidBanner)
    private readonly paidBannerRepository: Repository<PaidBanner>,
    @InjectRepository(UserInteraction)
    private readonly userInteractionRepository: Repository<UserInteraction>,
  ) {}

  private getCached<T>(key: string): T | null {
    const hit = this.cache.get(key);
    if (!hit) return null;
    if (Date.now() > hit.expiresAt) {
      this.cache.delete(key);
      return null;
    }
    return hit.data as T;
  }

  private setCache(key: string, data: any) {
    this.cache.set(key, { data, expiresAt: Date.now() + this.CACHE_TTL_MS });
  }

  async getDashboardStats() {
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const newOpinions = await this.opinionRepository
      .createQueryBuilder("o")
      .where("o.created_at >= :sevenDaysAgo", { sevenDaysAgo })
      .getCount();

    const activeDiscounts = await this.advertisementRepository
      .createQueryBuilder("a")
      .where("a.created_at >= :sevenDaysAgo", { sevenDaysAgo })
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
        discounts: "Last 7 days",
        jobOffers: "Last 7 days",
        users: "Last 30 days",
      },
    };
  }

  async getDashboardStatsByFaculty(facultyId: number) {
    const now = new Date();
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const newOpinionsByFaculty = await this.opinionRepository
      .createQueryBuilder("o")
      .innerJoin("o.student", "s")
      .where("s.faculty_id = :facultyId", { facultyId })
      .andWhere("o.created_at >= :oneDayAgo", { oneDayAgo })
      .getCount();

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

  private async safe<T>(p: Promise<T>, fallback: T, tag: string): Promise<T> {
    try {
      return await p;
    } catch (e) {
      console.error(`[stats] ${tag} failed:`, (e as Error).message);
      return fallback;
    }
  }

  async getOverview() {
    const cached = this.getCached<any>("overview");
    if (cached) return cached;

    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const twelveWeeksAgo = new Date(
      now.getTime() - 12 * 7 * 24 * 60 * 60 * 1000,
    );

    const [
      totalUsers,
      newUsersThisWeek,
      totalOpinions,
      opinionsThisWeek,
      totalMaterials,
      totalCursando,
      avgGradeRow,
      activeTodayRow,
      weeklyRegistrationsRaw,
      topCareersRaw,
      topSubjectsRaw,
      facultyBreakdownRaw,
    ] = await Promise.all([
      this.safe(
        this.userRepository.createQueryBuilder("u").getCount(),
        0,
        "totalUsers",
      ),
      this.safe(
        this.userRepository
          .createQueryBuilder("u")
          .where("u.created_at >= :d", { d: sevenDaysAgo })
          .getCount(),
        0,
        "newUsersThisWeek",
      ),
      this.safe(
        this.opinionRepository.createQueryBuilder("o").getCount(),
        0,
        "totalOpinions",
      ),
      this.safe(
        this.opinionRepository
          .createQueryBuilder("o")
          .where("o.created_at >= :d", { d: sevenDaysAgo })
          .getCount(),
        0,
        "opinionsThisWeek",
      ),
      this.safe(
        this.resourceRepository.createQueryBuilder("r").getCount(),
        0,
        "totalMaterials",
      ),
      this.safe(
        this.userSubjectRepository
          .createQueryBuilder("us")
          .where("us.status = :s", { s: "in_progress" })
          .getCount(),
        0,
        "totalCursando",
      ),
      this.safe(
        this.userSubjectRepository.manager
          .query(
            `SELECT AVG(best.score) AS avg
             FROM (
               SELECT MAX(score) AS score
               FROM user_subjects
               WHERE score IS NOT NULL AND score > 0
               GROUP BY user_id, subject_id
             ) best`,
          )
          .then((rows: any[]) => rows[0] ?? { avg: 0 }),
        { avg: 0 },
        "avgGrade",
      ),
      this.safe(
        this.activityRepository
          .createQueryBuilder("a")
          .select("COUNT(DISTINCT a.user_id)", "n")
          .where("a.created_at >= :d", { d: oneDayAgo })
          .getRawOne(),
        { n: 0 },
        "activeToday",
      ),
      this.safe(
        this.userRepository
          .createQueryBuilder("u")
          .select("YEARWEEK(u.created_at, 1)", "yw")
          .addSelect("COUNT(*)", "count")
          .where("u.created_at >= :d", { d: twelveWeeksAgo })
          .groupBy("yw")
          .orderBy("yw", "ASC")
          .getRawMany(),
        [] as any[],
        "weeklyRegistrations",
      ),
      this.safe(
        this.userRepository
          .createQueryBuilder("u")
          .innerJoin("u.career", "c")
          .select("c.name", "name")
          .addSelect("COUNT(u.id)", "users")
          .where("u.career_id IS NOT NULL")
          .groupBy("c.id")
          .orderBy("users", "DESC")
          .limit(5)
          .getRawMany(),
        [] as any[],
        "topCareers",
      ),
      this.safe(
        this.opinionRepository
          .createQueryBuilder("o")
          .innerJoin("o.subject", "s")
          .select("s.name", "name")
          .addSelect("COUNT(o.id)", "opinions")
          .groupBy("s.id")
          .orderBy("opinions", "DESC")
          .limit(5)
          .getRawMany(),
        [] as any[],
        "topSubjects",
      ),
      this.safe(
        this.userRepository
          .createQueryBuilder("u")
          .innerJoin("u.faculty", "f")
          .select("f.title", "name")
          .addSelect("COUNT(u.id)", "users")
          .where("u.faculty_id IS NOT NULL")
          .groupBy("f.id")
          .orderBy("users", "DESC")
          .getRawMany(),
        [] as any[],
        "facultyBreakdown",
      ),
    ]);

    const avgGrade = Number(avgGradeRow?.avg) || 0;
    const activeToday = Number(activeTodayRow?.n) || 0;
    const weeklyRegistrations = this.buildLast12Weeks(weeklyRegistrationsRaw);
    const topCareers = topCareersRaw.map((r: any) => ({
      name: r.name,
      users: Number(r.users),
    }));
    const topSubjects = topSubjectsRaw.map((r: any) => ({
      name: r.name,
      opinions: Number(r.opinions),
    }));
    const facultyBreakdown = facultyBreakdownRaw.map((r: any) => ({
      name: r.name,
      users: Number(r.users),
    }));

    const payload = {
      totalUsers,
      activeToday,
      newUsersThisWeek,
      totalOpinions,
      opinionsThisWeek,
      totalMaterials,
      totalCursando,
      avgGrade: Math.round(avgGrade * 10) / 10,
      weeklyRegistrations,
      topCareers,
      topSubjects,
      facultyBreakdown,
    };

    this.setCache("overview", payload);
    return payload;
  }

  async getCommercial() {
    const cached = this.getCached<any>("commercial");
    if (cached) return cached;

    const banners = await this.safe(
      this.paidBannerRepository
        .createQueryBuilder("b")
        .select(["b.id", "b.title"])
        .getMany(),
      [] as any[],
      "banners",
    );

    const interactionRows = await this.safe(
      this.userInteractionRepository
        .createQueryBuilder("i")
        .select("i.banner_id", "banner_id")
        .addSelect("i.interaction_type", "interaction_type")
        .addSelect("COUNT(*)", "count")
        .where("i.banner_id IS NOT NULL")
        .groupBy("i.banner_id")
        .addGroupBy("i.interaction_type")
        .getRawMany(),
      [] as any[],
      "interactionRows",
    );

    const byBanner = new Map<
      number,
      { impressions: number; clicks: number }
    >();
    interactionRows.forEach((r) => {
      const id = Number(r.banner_id);
      const entry = byBanner.get(id) || { impressions: 0, clicks: 0 };
      if (r.interaction_type === "view") {
        entry.impressions += Number(r.count);
      } else if (r.interaction_type === "click") {
        entry.clicks += Number(r.count);
      }
      byBanner.set(id, entry);
    });

    const bannerStats = banners.map((b: any) => {
      const s = byBanner.get(b.id) || { impressions: 0, clicks: 0 };
      const ctr = s.impressions
        ? Math.round((s.clicks / s.impressions) * 1000) / 10
        : 0;
      return {
        id: b.id,
        title: b.title || `Banner #${b.id}`,
        impressions: s.impressions,
        clicks: s.clicks,
        ctr,
      };
    });

    const totalImpressions = bannerStats.reduce(
      (a, b) => a + b.impressions,
      0,
    );
    const totalClicks = bannerStats.reduce((a, b) => a + b.clicks, 0);

    const weeklyImpressionsRaw = await this.safe(
      this.userInteractionRepository
        .createQueryBuilder("i")
        .select("YEARWEEK(i.created_at, 1)", "yw")
        .addSelect("COUNT(*)", "count")
        .where("i.banner_id IS NOT NULL")
        .andWhere("i.interaction_type = :t", { t: "view" })
        .andWhere("i.created_at >= :d", {
          d: new Date(Date.now() - 12 * 7 * 24 * 60 * 60 * 1000),
        })
        .groupBy("yw")
        .orderBy("yw", "ASC")
        .getRawMany(),
      [] as any[],
      "weeklyImpressions",
    );

    const weeklyImpressions = this.buildLast12Weeks(weeklyImpressionsRaw);

    const payload = {
      banners: bannerStats,
      totalImpressions,
      totalClicks,
      weeklyImpressions,
    };

    this.setCache("commercial", payload);
    return payload;
  }

  private buildLast12Weeks(
    raw: Array<{ yw: string; count: string | number }>,
  ): Array<{ week: string; count: number }> {
    const map = new Map<string, number>();
    raw.forEach((r) => map.set(String(r.yw), Number(r.count)));

    const out: Array<{ week: string; count: number }> = [];
    const now = new Date();
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 7 * 24 * 60 * 60 * 1000);
      const yw = this.yearWeekKey(d);
      const label = `${d.getDate()}/${d.getMonth() + 1}`;
      out.push({ week: label, count: map.get(yw) || 0 });
    }
    return out;
  }

  private yearWeekKey(d: Date): string {
    const target = new Date(
      Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()),
    );
    const dayNr = (target.getUTCDay() + 6) % 7;
    target.setUTCDate(target.getUTCDate() - dayNr + 3);
    const firstThursday = new Date(Date.UTC(target.getUTCFullYear(), 0, 4));
    const weekNumber =
      1 +
      Math.round(
        ((target.getTime() - firstThursday.getTime()) / 86400000 -
          3 +
          ((firstThursday.getUTCDay() + 6) % 7)) /
          7,
      );
    const year = target.getUTCFullYear();
    return `${year}${weekNumber.toString().padStart(2, "0")}`;
  }
}
