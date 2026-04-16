import axios from "axios";
import * as cheerio from "cheerio";
import { Logger } from "@nestjs/common";

import { JobScraper, ScrapedOffer } from "./types";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

export class ComputrabajoScraper implements JobScraper {
  readonly source = "manual" as const;
  private readonly logger = new Logger(ComputrabajoScraper.name);

  async search(keywords: string): Promise<ScrapedOffer[]> {
    const q = encodeURIComponent(keywords);
    const url = `https://www.computrabajo.com.ar/trabajo-de-${q.replace(/%20/g, "-")}`;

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
        this.logger.warn(`Computrabajo status=${status} for "${keywords}"`);
        return [];
      }

      const $ = cheerio.load(data);
      const offers: ScrapedOffer[] = [];
      const seen = new Set<string>();

      $("a[href*='/ofertas-de-trabajo/']").each((_, el) => {
        const href = $(el).attr("href") || "";
        if (!href || seen.has(href)) return;

        const title =
          $(el).find("h2, h1, .fs16, .fwB").first().text().trim() ||
          $(el).attr("title")?.trim() ||
          $(el).text().replace(/\s+/g, " ").trim().split("\n")[0].trim();
        if (!title || title.length < 8) return;

        const fullUrl = href.startsWith("http")
          ? href
          : `https://www.computrabajo.com.ar${href}`;

        const idMatch = href.match(/ofertas-de-trabajo\/([A-Z0-9]+)/i);
        const sourceId = idMatch
          ? `ct-${idMatch[1]}`
          : `ct-${Buffer.from(href).toString("base64").slice(0, 40)}`;

        const company =
          $(el)
            .closest("article, div, li")
            .find(".fc_base, [class*=empresa], [class*=company]")
            .first()
            .text()
            .trim() || null;

        seen.add(href);
        offers.push({
          source: this.source,
          source_id: sourceId.slice(0, 250),
          title: title.slice(0, 250),
          company: company ? company.slice(0, 250) : null,
          location: "Argentina",
          description: null,
          url: fullUrl.split("?")[0].slice(0, 500),
        });
      });

      return offers;
    } catch (e) {
      this.logger.warn(
        `Computrabajo scraper failed for "${keywords}": ${(e as Error).message}`,
      );
      return [];
    }
  }
}
