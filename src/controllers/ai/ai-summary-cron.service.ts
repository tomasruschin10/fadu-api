import { Inject, Injectable, Logger } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import { Repository } from "typeorm";

import { Subject } from "src/models/subject.entity";
import { Opinion } from "src/models/opinion.entity";
import { AiService } from "./ai.service";

const MAX_PER_RUN = 50;

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

@Injectable()
export class AiSummaryCronService {
  private readonly logger = new Logger(AiSummaryCronService.name);
  private running = false;

  constructor(
    @Inject("SUBJECT_REPOSITORY")
    private readonly subjectRepo: Repository<Subject>,
    @Inject("OPINION_REPOSITORY")
    private readonly opinionRepo: Repository<Opinion>,
    private readonly ai: AiService,
  ) {}

  /** 06:00 UTC = 03:00 America/Argentina/Buenos_Aires */
  @Cron("0 6 * * *")
  async daily() {
    await this.runOnce("cron");
  }

  async runOnce(
    trigger: "cron" | "manual",
  ): Promise<{ processed: number; updated: number; failed: number }> {
    if (this.running) {
      this.logger.warn(`ai-summary already running, ignoring ${trigger}`);
      return { processed: 0, updated: 0, failed: 0 };
    }
    this.running = true;
    this.logger.log(`ai-summary start (trigger=${trigger})`);
    let processed = 0;
    let updated = 0;
    let failed = 0;

    try {
      // Find subjects that need a summary:
      // 1. ai_summary IS NULL (never generated), OR
      // 2. Have opinions newer than ai_summary_updated_at (stale)
      // AND have 3+ opinions total.
      const candidates: { subject_id: number; cnt: number }[] =
        await this.opinionRepo
          .createQueryBuilder("o")
          .select("o.subject_id", "subject_id")
          .addSelect("COUNT(*)", "cnt")
          .groupBy("o.subject_id")
          .having("COUNT(*) >= 3")
          .getRawMany();

      if (candidates.length === 0) {
        this.logger.log("no candidates with 3+ opinions");
        return { processed: 0, updated: 0, failed: 0 };
      }

      const subjectIds = candidates.map((c) => c.subject_id);

      // Load the subjects to check ai_summary_updated_at
      const subjects = await this.subjectRepo
        .createQueryBuilder("s")
        .where("s.id IN (:...ids)", { ids: subjectIds })
        .getMany();

      const subjectMap = new Map(subjects.map((s) => [s.id, s]));

      // Filter to those needing regeneration
      const needsUpdate: number[] = [];
      for (const c of candidates) {
        const s = subjectMap.get(c.subject_id);
        if (!s) continue;
        if (!s.ai_summary || !s.ai_summary_updated_at) {
          needsUpdate.push(c.subject_id);
          continue;
        }
        // Check if there are opinions newer than the summary
        const newerCount = await this.opinionRepo
          .createQueryBuilder("o")
          .where("o.subject_id = :sid", { sid: c.subject_id })
          .andWhere("o.created_at > :since", {
            since: s.ai_summary_updated_at,
          })
          .getCount();
        if (newerCount > 0) {
          needsUpdate.push(c.subject_id);
        }
      }

      this.logger.log(
        `${needsUpdate.length} subjects need summary update (cap ${MAX_PER_RUN})`,
      );

      for (const sid of needsUpdate.slice(0, MAX_PER_RUN)) {
        processed++;
        try {
          const opinions = await this.opinionRepo.find({
            where: { subject_id: sid },
            order: { created_at: "DESC" },
            take: 5,
          });
          const subject = subjectMap.get(sid);
          const subjectName = subject?.name ?? `Materia #${sid}`;

          const result = await this.ai.summarize(
            subjectName,
            opinions.map((o) => ({
              title: (o.title ?? "").slice(0, 80),
              description: (o.description ?? "").slice(0, 150),
            })),
          );

          if (result.text && result.text.trim().length > 0) {
            await this.subjectRepo.update(sid, {
              ai_summary: result.text,
              ai_summary_updated_at: new Date(),
            } as any);
            updated++;
          }

          await sleep(2000);
        } catch (e) {
          this.logger.warn(
            `summary failed for subject ${sid}: ${(e as Error).message}`,
          );
          failed++;
        }
      }

      this.logger.log(
        `ai-summary done. processed=${processed} updated=${updated} failed=${failed}`,
      );
      return { processed, updated, failed };
    } finally {
      this.running = false;
    }
  }
}
