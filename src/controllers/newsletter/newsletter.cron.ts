import { Injectable, Logger } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import { NewsletterService } from "./newsletter.service";

@Injectable()
export class NewsletterCronService {
  private readonly logger = new Logger(NewsletterCronService.name);
  private running = false;

  constructor(private readonly newsletterService: NewsletterService) {}

  /** Días 1 y 15 de cada mes a las 13:00 UTC (10:00 Argentina).
   *  Solo corre si NEWSLETTER_CRON_ENABLED=true está seteado en el entorno. */
  @Cron("0 13 1,15 * *")
  async biweekly() {
    if (process.env.NEWSLETTER_CRON_ENABLED !== "true") {
      this.logger.debug("newsletter cron skipped — NEWSLETTER_CRON_ENABLED is not 'true'");
      return;
    }
    if (this.running) {
      this.logger.warn("newsletter cron already running, skipping");
      return;
    }
    this.running = true;
    this.logger.log("newsletter cron triggered");
    try {
      const result = await this.newsletterService.sendBiweeklyNewsletter(false);
      this.logger.log(
        `newsletter cron done — sent=${result.sent} failed=${result.failed} skipped=${result.skipped}`,
      );
    } catch (e: any) {
      this.logger.error(`newsletter cron error: ${e?.message}`, e?.stack);
    } finally {
      this.running = false;
    }
  }
}
