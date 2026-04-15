import axios from "axios";
import * as cheerio from "cheerio";
import { Logger } from "@nestjs/common";

import { JobScraper, ScrapedOffer } from "./types";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

/**
 * LinkedIn public jobs guest endpoint. Heavily rate-limited and may 999/429
 * silently — failures are logged and swallowed per spec.
 */
export class LinkedInScraper implements JobScraper {
  readonly source = "linkedin" as const;
  private readonly logger = new Logger(LinkedInScraper.name);

  async search(keywords: string): Promise<ScrapedOffer[]> {
    try {
      const url =
        "https://www.linkedin.com/jobs-guest/jobs/api/seeMoreJobPostings/search" +
        `?keywords=${encodeURIComponent(keywords)}` +
        "&location=Argentina&start=0";

      const { data, status } = await axios.get<string>(url, {
        timeout: 12_000,
        headers: {
          "User-Agent": UA,
          Accept: "text/html,application/xhtml+xml",
          "Accept-Language": "es-AR,es;q=0.9,en;q=0.8",
        },
        validateStatus: () => true,
      });

      if (status !== 200 || typeof data !== "string") {
        this.logger.warn(
          `LinkedIn returned status=${status} for "${keywords}"`,
        );
        return [];
      }

      const $ = cheerio.load(data);
      const offers: ScrapedOffer[] = [];

      $("li").each((_, li) => {
        const $li = $(li);
        const link =
          $li.find("a.base-card__full-link").attr("href") ||
          $li.find("a").attr("href") ||
          "";
        if (!link || !link.includes("/jobs/view/")) return;
        const idMatch = link.match(/\/jobs\/view\/(?:[^?/]*?-)?(\d+)/);
        const sourceId = idMatch ? idMatch[1] : link;

        const title =
          $li
            .find(".base-search-card__title, h3.base-search-card__title")
            .first()
            .text()
            .trim() || $li.find("h3").first().text().trim();
        const company =
          $li
            .find(".base-search-card__subtitle, h4.base-search-card__subtitle")
            .first()
            .text()
            .trim() || null;
        const location =
          $li.find(".job-search-card__location").first().text().trim() || null;

        if (!title) return;
        offers.push({
          source: this.source,
          source_id: sourceId.slice(0, 250),
          title: title.slice(0, 250),
          company: company ? company.slice(0, 250) : null,
          location: location ? location.slice(0, 250) : null,
          description: null,
          url: link.split("?")[0].slice(0, 500),
        });
      });

      return offers;
    } catch (e) {
      this.logger.warn(
        `LinkedIn scraper failed for "${keywords}": ${(e as Error).message}`,
      );
      return [];
    }
  }
}
