import { Injectable, Logger } from "@nestjs/common";
import axios from "axios";
import * as cheerio from "cheerio";

import { BlogPostRepository } from "src/modules/database/repositories/blogPostRepository.service";
import { AiService } from "../ai/ai.service";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

// The real UBA news pages. /contenidos/noticias doesn't exist; the
// actual listings are at /ubanoticias/home and on the main homepage.
const NEWS_SOURCES = [
  "https://www.uba.ar/ubanoticias/home",
  "https://www.uba.ar/",
];

type ScrapedItem = {
  sourceUrl: string;
  title: string;
  imageUrl?: string | null;
};

type FullArticle = {
  sourceUrl: string;
  title: string;
  text: string;
  imageUrl: string | null;
};

function sleep(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

function slugify(input: string): string {
  return (input || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

@Injectable()
export class UbaScraperService {
  private readonly logger = new Logger(UbaScraperService.name);
  private running = false;

  constructor(
    private readonly repo: BlogPostRepository,
    private readonly ai: AiService,
  ) {}

  // Apagado (dic 2026): reemplazado por BlogAutopilotService.
  // Se puede correr a mano con POST /admin/blog/scrape/run.
  async daily() {
    await this.runOnce("cron");
  }

  async runOnce(trigger: "cron" | "manual"): Promise<{
    found: number;
    inserted: number;
    skipped: number;
    failed: number;
  }> {
    if (this.running) {
      this.logger.warn(`uba scraper already running, ignoring ${trigger}`);
      return { found: 0, inserted: 0, skipped: 0, failed: 0 };
    }
    this.running = true;
    this.logger.log(`uba scraper start (trigger=${trigger})`);

    let found = 0;
    let inserted = 0;
    let skipped = 0;
    let failed = 0;

    try {
      const items = await this.fetchNewsIndex();
      found = items.length;
      this.logger.log(`scraped ${found} items from uba.ar`);

      for (const item of items) {
        try {
          // Dedup by source_url — cheapest win.
          const existing = await this.repo.getBySourceUrl(item.sourceUrl);
          if (existing) {
            skipped++;
            continue;
          }

          // 1 req/s between full-article fetches to be polite.
          await sleep(1000);
          const article = await this.fetchArticle(item);
          if (!article || !article.text || article.text.length < 200) {
            this.logger.warn(
              `skipping ${item.sourceUrl}: could not extract article text`,
            );
            skipped++;
            continue;
          }

          // Claude rewrite — don't let a single AI failure kill the batch.
          let rewrite;
          try {
            this.logger.log(
              `[SCRAPER] calling AI rewrite for: "${article.title.slice(0, 60)}" (text length: ${article.text.length})`,
            );
            rewrite = await this.ai.generateBlogFromNews({
              originalTitle: article.title,
              originalText: article.text,
              sourceUrl: article.sourceUrl,
            });
            this.logger.log(
              `[SCRAPER] AI rewrite OK — title: "${rewrite.title?.slice(0, 60)}", content length: ${rewrite.content?.length ?? 0}`,
            );
          } catch (e: any) {
            this.logger.error(
              `[SCRAPER] AI rewrite FAILED for "${article.title.slice(0, 60)}": ${e?.message} | status: ${e?.status ?? e?.response?.status ?? "?"} | details: ${JSON.stringify(e?.response?.data ?? e?.response ?? "none").slice(0, 300)}`,
            );
            failed++;
            continue;
          }

          const slug = await this.ensureUniqueSlug(
            rewrite.slug || slugify(rewrite.title || article.title),
          );

          try {
            await this.repo.create({
              title: rewrite.title || article.title.slice(0, 255),
              slug,
              excerpt: rewrite.summary || null,
              content: rewrite.content || "",
              cover_image_url: article.imageUrl || null,
              source_url: article.sourceUrl,
              faculty_id: null,
              author: "Muy App",
              status: "published",
              published_at: new Date(),
              seo_title: rewrite.title || article.title.slice(0, 255),
              seo_description: rewrite.summary?.slice(0, 255) || null,
            });
            inserted++;
            this.logger.log(`[SCRAPER] inserted blog post: "${slug}"`);
          } catch (dbErr: any) {
            this.logger.error(
              `[SCRAPER] DB insert FAILED for slug="${slug}": ${dbErr?.message} | query: ${dbErr?.query?.slice?.(0, 200) ?? "n/a"}`,
            );
            failed++;
          }
        } catch (e) {
          this.logger.warn(
            `uba scraper item failed (${item.sourceUrl}): ${(e as Error).message}`,
          );
          failed++;
        }
      }

      this.logger.log(
        `uba scraper done. found=${found} inserted=${inserted} skipped=${skipped} failed=${failed}`,
      );
      return { found, inserted, skipped, failed };
    } finally {
      this.running = false;
    }
  }

  // ---- scraping internals ------------------------------------------------

  private async fetchNewsIndex(): Promise<ScrapedItem[]> {
    const allItems: ScrapedItem[] = [];
    const seen = new Set<string>();

    for (const sourceUrl of NEWS_SOURCES) {
      try {
        const { data, status } = await axios.get<string>(sourceUrl, {
          headers: {
            "User-Agent": UA,
            Accept: "text/html",
            "Accept-Language": "es-AR,es;q=0.9",
          },
          timeout: 15_000,
          validateStatus: () => true,
        });
        if (status !== 200 || typeof data !== "string") {
          this.logger.warn(`uba news source ${sourceUrl} status=${status}`);
          continue;
        }

        const $ = cheerio.load(data);

        // UBA news links follow the pattern /ubanoticias/noticias/{id}
        // or /ubaciencia/noticias/{id}. We match all <a> whose href
        // contains that pattern.
        $("a").each((_, el) => {
          const href = $(el).attr("href") || "";
          if (!href) return;
          if (
            !href.includes("/ubanoticias/noticias/") &&
            !href.includes("/ubaciencia/noticias/")
          ) {
            return;
          }

          const full = this.absoluteUrl(href);
          if (!full) return;
          if (seen.has(full)) return;

          // Title: text inside the <a>, or the closest heading, or attr title.
          let title =
            $(el).find("h1,h2,h3,h4,h5,h6").first().text().trim() ||
            $(el).attr("title")?.trim() ||
            $(el).text().replace(/\s+/g, " ").trim();

          // Skip nav/footer links with very short or generic text.
          if (!title || title.length < 10) return;
          // Some links contain the full article teaser — truncate.
          title = title.slice(0, 240);

          const img =
            $(el).find("img").attr("src") ||
            $(el)
              .closest("div,section,article")
              .find("img")
              .first()
              .attr("src") ||
            null;

          seen.add(full);
          allItems.push({
            sourceUrl: full,
            title,
            imageUrl: img ? this.absoluteUrl(img) : null,
          });
        });
      } catch (e) {
        this.logger.warn(
          `uba news source ${sourceUrl} fetch failed: ${(e as Error).message}`,
        );
      }
    }

    this.logger.log(
      `fetchNewsIndex found ${allItems.length} items from ${NEWS_SOURCES.length} sources`,
    );
    return allItems.slice(0, 10);
  }

  private async fetchArticle(item: ScrapedItem): Promise<FullArticle | null> {
    try {
      const { data, status } = await axios.get<string>(item.sourceUrl, {
        headers: {
          "User-Agent": UA,
          Accept: "text/html",
          "Accept-Language": "es-AR,es;q=0.9",
        },
        timeout: 12_000,
        validateStatus: () => true,
      });
      if (status !== 200 || typeof data !== "string") return null;

      const $ = cheerio.load(data);
      const title =
        $("h1").first().text().trim() ||
        $("title").first().text().trim() ||
        item.title;

      // Pick the densest text block we can find.
      const bodyCandidates = [
        $("article").first(),
        $(".field--name-body").first(),
        $(".node__content").first(),
        $("main").first(),
      ];
      let body = "";
      for (const block of bodyCandidates) {
        if (block && block.length) {
          const txt = block.text().replace(/\s+/g, " ").trim();
          if (txt.length > body.length) body = txt;
        }
      }

      const img =
        item.imageUrl ||
        $('meta[property="og:image"]').attr("content") ||
        $("article img, .field--name-body img, main img").first().attr("src") ||
        null;

      return {
        sourceUrl: item.sourceUrl,
        title: title.slice(0, 240),
        text: body,
        imageUrl: img ? this.absoluteUrl(img) : null,
      };
    } catch (e) {
      this.logger.warn(
        `fetchArticle failed for ${item.sourceUrl}: ${(e as Error).message}`,
      );
      return null;
    }
  }

  private absoluteUrl(href: string): string | null {
    try {
      if (/^https?:\/\//i.test(href)) return href;
      if (href.startsWith("//")) return `https:${href}`;
      if (href.startsWith("/")) return `https://uba.ar${href}`;
      return null;
    } catch {
      return null;
    }
  }

  private async ensureUniqueSlug(base: string): Promise<string> {
    let candidate = base || `nota-${Date.now()}`;
    let counter = 1;
    while (true) {
      const existing = await this.repo.getBySlug(candidate);
      if (!existing) return candidate;
      counter += 1;
      candidate = `${base}-${counter}`;
      if (counter > 50) return `${base}-${Date.now()}`;
    }
  }
}
