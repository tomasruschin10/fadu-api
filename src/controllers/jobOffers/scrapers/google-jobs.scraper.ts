import axios from "axios";
import { Logger } from "@nestjs/common";

import { JobScraper, ScrapedOffer } from "./types";

const SERPAPI_BASE = "https://serpapi.com/search.json";

/**
 * Google Jobs scraper. Prefers SerpAPI when SERPAPI_KEY is set.
 * Without an API key, returns an empty array (Google Jobs HTML is heavily
 * JS-rendered and not safe to scrape from a server).
 */
export class GoogleJobsScraper implements JobScraper {
  readonly source = "google_jobs" as const;
  private readonly logger = new Logger(GoogleJobsScraper.name);

  async search(keywords: string): Promise<ScrapedOffer[]> {
    const apiKey = process.env.SERPAPI_KEY;
    if (!apiKey) {
      this.logger.warn(
        "SERPAPI_KEY missing — skipping Google Jobs source for query: " +
          keywords,
      );
      return [];
    }

    try {
      const { data } = await axios.get(SERPAPI_BASE, {
        params: {
          engine: "google_jobs",
          q: `${keywords} Buenos Aires`,
          location: "Buenos Aires, Argentina",
          hl: "es",
          gl: "ar",
          api_key: apiKey,
        },
        timeout: 12_000,
      });

      const results: any[] = data?.jobs_results ?? [];
      const offers: ScrapedOffer[] = [];
      for (const r of results) {
        const sourceId =
          r?.job_id ??
          r?.detected_extensions?.job_id ??
          r?.share_link ??
          `${r?.title}-${r?.company_name}`;
        if (!sourceId) continue;
        const url =
          r?.related_links?.[0]?.link ??
          r?.share_link ??
          r?.via ??
          "https://www.google.com/search?q=" + encodeURIComponent(r?.title || "");
        offers.push({
          source: this.source,
          source_id: String(sourceId).slice(0, 250),
          title: String(r?.title ?? "").slice(0, 250),
          company: r?.company_name ? String(r.company_name).slice(0, 250) : null,
          location: r?.location ? String(r.location).slice(0, 250) : null,
          description: r?.description
            ? String(r.description).slice(0, 4000)
            : null,
          url: String(url).slice(0, 500),
        });
      }
      return offers;
    } catch (e) {
      this.logger.warn(
        `Google Jobs (SerpAPI) failed for "${keywords}": ${(e as Error).message}`,
      );
      return [];
    }
  }
}
