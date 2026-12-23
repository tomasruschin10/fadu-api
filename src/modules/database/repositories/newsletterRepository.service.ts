import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { NewsletterSubscriber } from "../../../models/newsletterSubscriber.entity";

@Injectable()
export class NewsletterRepository {
  constructor(
    @Inject("NEWSLETTER_REPOSITORY")
    private repo: Repository<NewsletterSubscriber>,
  ) {}

  async subscribe(email: string, source: string, path: string | null): Promise<{ created: boolean }> {
    const existing = await this.repo.findOne({ where: { email } });
    if (existing) {
      // Reactivar si estaba inactivo
      if (!existing.active) {
        await this.repo.update({ id: existing.id }, { active: true });
      }
      return { created: false };
    }
    await this.repo.save(this.repo.create({ email, source, path }));
    return { created: true };
  }

  async count(): Promise<number> {
    return this.repo.count({ where: { active: true } });
  }

  async countBySource(): Promise<Record<string, number>> {
    const rows = await this.repo
      .createQueryBuilder("n")
      .select("n.source", "source")
      .addSelect("COUNT(*)", "count")
      .where("n.active = true")
      .groupBy("n.source")
      .getRawMany<{ source: string; count: string }>();
    const out: Record<string, number> = {};
    for (const r of rows) out[r.source] = Number(r.count);
    return out;
  }

  async unsubscribe(email: string): Promise<void> {
    await this.repo.update({ email }, { active: false });
  }
}
