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

export class ComputrabajoScraper implements JobScraper {
  readonly source = "manual" as const;
  private readonly logger = new Logger(ComputrabajoScraper.name);

  async search(keywords: string): Promise<ScrapedOffer[]> {
    const slug = slugify(keywords);
    const url = `https://ar.computrabajo.com/trabajo-de-${slug}`;

    try {
      const { data, status } = await axios.get<string>(url, {
        timeout: 15_000,
        maxRedirects: 5,
        headers: {
          "User-Agent": UA,
          Accept: "text/html,application/xhtml+xml",
          "Accept-Language": "es-AR,es;q=0.9",
          Referer: "https://ar.computrabajo.com/",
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

      $('a[href*="/ofertas-de-trabajo/oferta-de-trabajo-de-"]').each(
        (_, el) => {
          const rawHref = $(el).attr("href") || "";
          const href = rawHref.split("#")[0];
          if (!href || seen.has(href)) return;

          const title =
            $(el).find("p, span, h2, h3").first().text().trim() ||
            $(el).text().replace(/\s+/g, " ").trim().split("\n")[0].trim();
          if (!title || title.length < 8) return;

          const fullUrl = href.startsWith("http")
            ? href
            : `https://ar.computrabajo.com${href}`;

          const idMatch = href.match(/([A-F0-9]{30,})/i);
          const sourceId = idMatch
            ? `ct-${idMatch[1].slice(0, 40)}`
            : `ct-${slugify(title).slice(0, 40)}`;

          const container = $(el).closest("article, div");

          const company =
            container
              .find("p.fc_base, span.fc_base, [class*=empresa]")
              .first()
              .text()
              .trim() || null;

          const logoImg =
            container.find("img[src*=logo], img[src*=empresa], img.company-logo").first().attr("src") ||
            container.find("img").first().attr("src") ||
            null;
          const logoUrl = logoImg && logoImg.startsWith("http") ? logoImg : null;

          seen.add(href);
          offers.push({
            source: this.source,
            source_id: sourceId.slice(0, 250),
            title: title.slice(0, 250),
            company: company ? company.slice(0, 250) : null,
            location: "Argentina",
            description: null,
            url: fullUrl.slice(0, 500),
            company_logo_url: logoUrl ? logoUrl.slice(0, 500) : null,
          });
        },
      );

      this.logger.log(
        `Computrabajo found ${offers.length} offers for "${keywords}"`,
      );
      return offers;
    } catch (e) {
      this.logger.warn(
        `Computrabajo scraper failed for "${keywords}": ${(e as Error).message}`,
      );
      return [];
    }
  }
}
