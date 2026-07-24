import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { ContentReport } from "../../../models/contentReport.entity";

@Injectable()
export class ContentReportRepository {
  constructor(
    @Inject("CONTENT_REPORT_REPOSITORY")
    private repo: Repository<ContentReport>,
  ) {}

  async create(
    reporterId: number,
    contentType: "post" | "comment",
    contentId: number,
    reason?: string,
  ): Promise<ContentReport> {
    const entity = this.repo.create({
      reporter_id: reporterId,
      content_type: contentType,
      content_id: contentId,
      reason: reason ?? null,
    });
    return this.repo.save(entity);
  }
}
