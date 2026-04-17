import { JobOfferSource } from "src/models/jobOffer.entity";

export type ScrapedOffer = {
  source: JobOfferSource;
  source_id: string;
  title: string;
  company: string | null;
  location: string | null;
  description: string | null;
  url: string;
  company_logo_url?: string | null;
};

export interface JobScraper {
  readonly source: JobOfferSource;
  search(keywords: string): Promise<ScrapedOffer[]>;
}
