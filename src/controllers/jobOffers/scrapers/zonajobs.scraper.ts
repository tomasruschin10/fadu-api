import axios from "axios";
import * as cheerio from "cheerio";
import { Logger } from "@nestjs/common";

import { JobScraper, ScrapedOffer } from "./types";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

function slugify(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export class ZonaJobsScraper implements JobScraper {
  readonly source = "zonajobs" as const;
  private readonly logger = new Logger(ZonaJobsScraper.name);

  async search(keywords: string): Promise<ScrapedOffer[]> {
    const slug = slugify(keywords);
    const url = `https://www.zonajobs.com.ar/empleos-busqueda-${slug}.html`;

    try {
      const { data, status } = await axios.get<string>(url, {
        timeout: 12_000,
        headers: {
          "User-Agent": UA,
          Accept: "text/html,application/xhtml+xml",
          "Accept-Language": "es-AR,es;q=0.9",
        },
        validateStatus: () => true,
      });

      if (status !== 200 || typeof data !== "string") {
        this.logger.warn(`ZonaJobs status=${status} for "${keywords}"`);
        return [];
      }

      const $ = cheerio.load(data);
      const offers: ScrapedOffer[] = [];

      $("a").each((_, a) => {
        const href = $(a).attr("href") || "";
        if (!href.includes("/empleos/") && !href.includes("-id-")) return;
        const idMatch = href.match(/-id-(\d+)/i) || href.match(/\/(\d{6,})/);
        if (!idMatch) return;
        const sourceId = idMatch[1];

        const $a = $(a);
        const title =
          $a.find("h2, h3").first().text().trim() ||
          $a.attr("title") ||
          $a.text().trim().split("\n")[0].trim();
        if (!title) return;

        const company =
          $a
            .closest("article, li, div")
            .find("h3, .company, [class*=company]")
            .first()
            .text()
            .trim() || null;
        const location =
          $a
            .closest("article, li, div")
            .find("[class*=location], [class*=ubicacion]")
            .first()
            .text()
            .trim() || null;

        const fullUrl = href.startsWith("http")
          ? href
          : `https://www.zonajobs.com.ar${href}`;

        offers.push({
          source: this.source,
          source_id: sourceId.slice(0, 250),
          title: title.slice(0, 250),
          company: company ? company.slice(0, 250) : null,
          location: location ? location.slice(0, 250) : null,
          description: null,
          url: fullUrl.split("?")[0].slice(0, 500),
        });
      });

      // Dedup within page (anchors can repeat)
      const seen = new Set<string>();
      return offers.filter((o) => {
        if (seen.has(o.source_id)) return false;
        seen.add(o.source_id);
        return true;
      });
    } catch (e) {
      this.logger.warn(
        `ZonaJobs scraper failed for "${keywords}": ${(e as Error).message}`,
      );
      return [];
    }
  }
}
