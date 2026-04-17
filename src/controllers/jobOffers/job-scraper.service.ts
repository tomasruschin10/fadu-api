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
import { ComputrabajoScraper } from "./scrapers/computrabajo.scraper";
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

// Generic searches for the weekly student-job scraper.
const GENERIC_KEYWORDS = [
  "pasantía estudiante universitario",
  "pasantía UBA",
  "trabajo part-time estudiante",
  "junior estudiante universitario Argentina",
];

// Faculty tagging rules: if the offer TITLE contains one of the
// keywords, tag it with that faculty_id. Real DB IDs:
// 1=FADU, 2=Derecho, 3=Ingeniería, 6=Ciencias Económicas
const FACULTY_TAG_RULES: { facultyId: number; rx: RegExp }[] = [
  { facultyId: 1, rx: /diseño\s*gráfico|diseño\s*industrial|arquitectura/i },
  { facultyId: 3, rx: /sistemas|software|desarrollador|programador/i },
  { facultyId: 6, rx: /contador|economista|finanzas/i },
  { facultyId: 2, rx: /abogado|estudio\s*jurídico/i },
];

function detectFaculties(title: string): number[] {
  const ids: number[] = [];
  for (const rule of FACULTY_TAG_RULES) {
    if (rule.rx.test(title)) ids.push(rule.facultyId);
  }
  return ids;
}

function sleep(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

@Injectable()
export class JobScraperService {
  private readonly logger = new Logger(JobScraperService.name);
  private readonly scrapers: JobScraper[];
  private running = false;

  private readonly genericScrapers: JobScraper[];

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
    // ZonaJobs es SPA (client-side rendering) — cheerio no puede parsearla.
    // Solo Computrabajo devuelve HTML con links scrapables.
    this.genericScrapers = [new ComputrabajoScraper()];
  }

  /** 09:00 UTC = 06:00 America/Argentina/Buenos_Aires — daily faculty run */
  @Cron("0 9 * * *")
  async dailyRun() {
    await this.runOnce("cron");
  }

  /** Fridays 11:00 UTC = 08:00 AR — weekly generic student-job scraper */
  @Cron("0 11 * * 5")
  async weeklyGenericRun() {
    await this.runGeneric("cron");
  }

  /**
   * Generic scraper: searches broad student keywords on ZonaJobs +
   * Computrabajo, tags by faculty based on title keywords, dedupes
   * by URL, cap 20 inserts per run.
   */
  async runGeneric(trigger: "cron" | "manual"): Promise<{
    found: number;
    inserted: number;
    skipped: number;
  }> {
    if (this.running) {
      this.logger.warn(`scraper already running, ignoring generic ${trigger}`);
      return { found: 0, inserted: 0, skipped: 0 };
    }
    this.running = true;
    this.logger.log(`generic scraper start (trigger=${trigger})`);
    let found = 0;
    let inserted = 0;
    let skipped = 0;
    const MAX_INSERTS = 20;

    try {
      for (const kw of GENERIC_KEYWORDS) {
        if (inserted >= MAX_INSERTS) break;
        for (const scraper of this.genericScrapers) {
          if (inserted >= MAX_INSERTS) break;
          await sleep(1500);
          let scraped: ScrapedOffer[] = [];
          try {
            scraped = await scraper.search(kw);
          } catch (e) {
            this.logger.warn(
              `${scraper.source} threw for "${kw}": ${(e as Error).message}`,
            );
            continue;
          }
          found += scraped.length;

          for (const s of scraped) {
            if (inserted >= MAX_INSERTS) break;
            if (!this.passesLocationFilter(s.location)) {
              skipped++;
              continue;
            }
            try {
              const facultyIds = detectFaculties(s.title);
              const res = await this.jobOfferRepo.upsertBySource(
                s.source,
                s.source_id,
                {
                  title: s.title,
                  company: s.company,
                  location: s.location,
                  description: s.description,
                  url: s.url,
                  faculty_ids: facultyIds.length > 0 ? facultyIds : null,
                  career_ids: null,
                  is_active: 1,
                  company_logo_url: (s as any).company_logo_url ?? null,
                },
              );
              if (res.inserted) inserted++;
              else skipped++;
            } catch (e) {
              this.logger.warn(
                `upsert failed (${s.source}/${s.source_id}): ${(e as Error).message}`,
              );
            }
          }
        }
      }

      this.logger.log(
        `generic scraper done. found=${found} inserted=${inserted} skipped=${skipped}`,
      );
      return { found, inserted, skipped };
    } finally {
      this.running = false;
    }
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
