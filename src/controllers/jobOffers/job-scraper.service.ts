import { Inject, Injectable, Logger } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import { Repository } from "typeorm";

import { Career } from "src/models/career.entity";
import { JobOffer } from "src/models/jobOffer.entity";
import { JobOfferRepository } from "src/modules/database/repositories/jobOfferRepository.service";
import { NotificationService } from "../notifications/notification.service";

import { GoogleJobsScraper } from "./scrapers/google-jobs.scraper";
import { LinkedInScraper } from "./scrapers/linkedin.scraper";
import { ZonaJobsScraper } from "./scrapers/zonajobs.scraper";
import { JobScraper, ScrapedOffer } from "./scrapers/types";

const FACULTY_KEYWORDS: Record<number, string[]> = {
  1: [
    "diseño gráfico",
    "diseño industrial",
    "diseño UX UI",
    "arquitecto",
    "diseño textil",
    "diseño de imagen y sonido",
  ],
  2: [
    "contador",
    "auditor",
    "economista",
    "administración de empresas",
    "actuario",
    "finanzas",
  ],
  3: [
    "abogado junior",
    "abogado trainee",
    "estudio jurídico",
    "paralegal",
  ],
  4: [
    "ingeniero civil",
    "ingeniero industrial",
    "ingeniero informático",
    "desarrollador",
    "programador",
  ],
  5: ["médico", "residencia médica", "salud"],
  6: [
    "data science",
    "data analyst",
    "biotecnología",
    "bioinformática",
    "matemático",
    "físico",
  ],
};

const ALLOWED_LOCATION_RX =
  /buenos aires|caba|gba|capital federal|argentina|remoto|remote/i;

function sleep(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

@Injectable()
export class JobScraperService {
  private readonly logger = new Logger(JobScraperService.name);
  private readonly scrapers: JobScraper[];
  private running = false;

  constructor(
    private readonly jobOfferRepo: JobOfferRepository,
    private readonly notifications: NotificationService,
    @Inject("CAREER_REPOSITORY")
    private readonly careerRepo: Repository<Career>,
  ) {
    this.scrapers = [
      new GoogleJobsScraper(),
      new LinkedInScraper(),
      new ZonaJobsScraper(),
    ];
  }

  /** 09:00 UTC = 06:00 America/Argentina/Buenos_Aires */
  @Cron("0 9 * * *")
  async dailyRun() {
    await this.runOnce("cron");
  }

  /**
   * Runs all configured scrapers for every faculty keyword set, dedupes,
   * persists, and triggers grouped in-app notifications. Safe to call from
   * the cron or from a manual admin endpoint.
   */
  async runOnce(trigger: "cron" | "manual"): Promise<{
    inserted: number;
    skipped: number;
    deactivated: number;
    perFaculty: Record<number, number>;
  }> {
    if (this.running) {
      this.logger.warn(`scraper already running, ignoring ${trigger} trigger`);
      return { inserted: 0, skipped: 0, deactivated: 0, perFaculty: {} };
    }
    this.running = true;
    this.logger.log(`scraper run start (trigger=${trigger})`);
    const perFaculty: Record<number, number> = {};
    let inserted = 0;
    let skipped = 0;

    try {
      const careersByFaculty = await this.loadCareerIdsByFaculty();

      for (const [facultyIdStr, keywords] of Object.entries(FACULTY_KEYWORDS)) {
        const facultyId = Number(facultyIdStr);
        const careerIds = careersByFaculty[facultyId] ?? [];
        let facultyNew = 0;

        for (const kw of keywords) {
          for (const scraper of this.scrapers) {
            // Rate limit: 1 request/sec per scraper.
            await sleep(1000);
            let scraped: ScrapedOffer[] = [];
            try {
              scraped = await scraper.search(kw);
            } catch (e) {
              this.logger.warn(
                `${scraper.source} threw for "${kw}": ${(e as Error).message}`,
              );
              continue;
            }

            for (const s of scraped) {
              if (!this.passesLocationFilter(s.location)) {
                skipped++;
                continue;
              }
              try {
                const res = await this.jobOfferRepo.upsertBySource(
                  s.source,
                  s.source_id,
                  {
                    title: s.title,
                    company: s.company,
                    location: s.location,
                    description: s.description,
                    url: s.url,
                    faculty_ids: [facultyId],
                    career_ids: careerIds,
                    is_active: 1,
                  },
                );
                if (res.inserted) {
                  inserted++;
                  facultyNew++;
                } else {
                  await this.mergeFacultyOnExisting(res.entity, facultyId);
                }
              } catch (e) {
                this.logger.warn(
                  `upsert failed (${s.source}/${s.source_id}): ${(e as Error).message}`,
                );
              }
            }
          }
        }

        perFaculty[facultyId] = facultyNew;
        if (facultyNew > 0) {
          await this.notifyFacultyAboutNewOffers(facultyId, facultyNew).catch(
            (e) =>
              this.logger.warn(
                `notify faculty ${facultyId} failed: ${(e as Error).message}`,
              ),
          );
        }
      }

      const deactivated = await this.jobOfferRepo.deactivateOlderThan(30);
      this.logger.log(
        `scraper run done. inserted=${inserted} skipped=${skipped} deactivated=${deactivated}`,
      );
      return { inserted, skipped, deactivated, perFaculty };
    } finally {
      this.running = false;
    }
  }

  // ------------------------------------------------------------------

  private passesLocationFilter(location: string | null | undefined): boolean {
    if (!location) return true;
    return ALLOWED_LOCATION_RX.test(location);
  }

  private async loadCareerIdsByFaculty(): Promise<Record<number, number[]>> {
    const map: Record<number, number[]> = {};
    try {
      const rows = await this.careerRepo
        .createQueryBuilder("c")
        .select(["c.id AS id", "c.faculty_id AS faculty_id"])
        .where("c.faculty_id IS NOT NULL")
        .getRawMany<{ id: number; faculty_id: number }>();
      for (const r of rows) {
        if (!map[r.faculty_id]) map[r.faculty_id] = [];
        map[r.faculty_id].push(r.id);
      }
    } catch (e) {
      this.logger.warn(
        `loadCareerIdsByFaculty failed: ${(e as Error).message}`,
      );
    }
    return map;
  }

  private async mergeFacultyOnExisting(
    entity: JobOffer,
    facultyId: number,
  ): Promise<void> {
    const current = Array.isArray(entity.faculty_ids) ? entity.faculty_ids : [];
    if (current.includes(facultyId)) return;
    const next = [...current, facultyId];
    await this.jobOfferRepo.update(entity.id, { faculty_ids: next });
  }

  private async notifyFacultyAboutNewOffers(
    facultyId: number,
    count: number,
  ): Promise<void> {
    const userIds = await this.notifications.getUsersInFaculty(facultyId);
    if (userIds.length === 0) return;
    const title =
      count === 1
        ? "1 oferta laboral nueva"
        : `${count} ofertas laborales nuevas`;
    const body =
      count === 1
        ? "Hay una oferta nueva para tu carrera"
        : `Tenés ${count} ofertas nuevas para tu carrera`;
    await this.notifications.sendMany(
      userIds,
      title,
      body,
      "job",
      null,
      "in_app_only",
    );
  }
}
