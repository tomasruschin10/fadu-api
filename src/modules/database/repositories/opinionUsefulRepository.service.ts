import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { OpinionUseful } from "../../../models/opinionUseful.entity";

@Injectable()
export class OpinionUsefulRepository {
  constructor(
    @Inject("OPINION_USEFUL_REPOSITORY")
    private repo: Repository<OpinionUseful>,
  ) {}

  async toggle(
    opinionId: number,
    userId: number,
  ): Promise<{ liked: boolean; count: number }> {
    const existing = await this.repo.findOne({
      where: { opinion_id: opinionId, user_id: userId },
    });
    if (existing) {
      await this.repo.delete(existing.id);
    } else {
      const entity = this.repo.create({
        opinion_id: opinionId,
        user_id: userId,
      });
      await this.repo.save(entity);
    }
    const count = await this.repo.count({ where: { opinion_id: opinionId } });
    return { liked: !existing, count };
  }

  async countByOpinionIds(
    ids: number[],
  ): Promise<Map<number, number>> {
    const map = new Map<number, number>();
    if (!ids || ids.length === 0) return map;
    const raw = await this.repo
      .createQueryBuilder("u")
      .select("u.opinion_id", "opinion_id")
      .addSelect("COUNT(*)", "count")
      .where("u.opinion_id IN (:...ids)", { ids })
      .groupBy("u.opinion_id")
      .getRawMany();
    raw.forEach((r) => map.set(Number(r.opinion_id), Number(r.count)));
    return map;
  }

  async likedByUser(
    userId: number,
    ids: number[],
  ): Promise<Set<number>> {
    const set = new Set<number>();
    if (!ids || ids.length === 0 || !userId) return set;
    const rows = await this.repo
      .createQueryBuilder("u")
      .select("u.opinion_id", "opinion_id")
      .where("u.user_id = :userId", { userId })
      .andWhere("u.opinion_id IN (:...ids)", { ids })
      .getRawMany();
    rows.forEach((r) => set.add(Number(r.opinion_id)));
    return set;
  }
}
