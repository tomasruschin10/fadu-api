import { Injectable, Logger } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import axios from "axios";
import * as cheerio from "cheerio";

import { BlogPostRepository } from "src/modules/database/repositories/blogPostRepository.service";
import { AiService } from "../ai/ai.service";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

const NEWS_INDEX = "https://uba.ar/contenidos/noticias";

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

  /** 11:00 UTC = 08:00 America/Argentina/Buenos_Aires */
  @Cron("0 11 * * *")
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
      this.logger.log(`scraped ${found} items from ${NEWS_INDEX}`);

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
            rewrite = await this.ai.generateBlogFromNews({
              originalTitle: article.title,
              originalText: article.text,
              sourceUrl: article.sourceUrl,
            });
          } catch (e) {
            this.logger.warn(
              `AI rewrite failed for ${item.sourceUrl}: ${(e as Error).message}`,
            );
            failed++;
            continue;
          }

          const slug = await this.ensureUniqueSlug(
            rewrite.slug || slugify(rewrite.title || article.title),
          );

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
    try {
      const { data, status } = await axios.get<string>(NEWS_INDEX, {
        headers: {
          "User-Agent": UA,
          Accept: "text/html",
          "Accept-Language": "es-AR,es;q=0.9",
        },
        timeout: 12_000,
        validateStatus: () => true,
      });
      if (status !== 200 || typeof data !== "string") {
        this.logger.warn(`uba news index status=${status}`);
        return [];
      }

      const $ = cheerio.load(data);
      const items: ScrapedItem[] = [];
      const seen = new Set<string>();

      // Try a few likely selectors. Site structure may evolve — be forgiving.
      const candidates = $(
        "article a, .views-row a, .news-item a, .noticia a, a.noticia",
      );
      candidates.each((_, el) => {
        const href = $(el).attr("href") || "";
        if (!href) return;

        const full = this.absoluteUrl(href);
        if (!full) return;
        if (!full.includes("uba.ar")) return;
        // Skip the index page itself and non-article links.
        if (full === NEWS_INDEX) return;
        if (seen.has(full)) return;

        const title =
          $(el).attr("title") ||
          $(el).find("h1,h2,h3,h4").first().text().trim() ||
          $(el).text().trim();
        if (!title || title.length < 8) return;

        const img =
          $(el).find("img").attr("src") ||
          $(el).closest("article,.views-row,.noticia").find("img").attr("src") ||
          null;

        seen.add(full);
        items.push({
          sourceUrl: full,
          title: title.slice(0, 240),
          imageUrl: img ? this.absoluteUrl(img) : null,
        });
      });

      return items.slice(0, 10);
    } catch (e) {
      this.logger.warn(`uba news index fetch failed: ${(e as Error).message}`);
      return [];
    }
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
