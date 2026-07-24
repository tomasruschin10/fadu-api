import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateContentReports1781200000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS content_reports (
        id           INT AUTO_INCREMENT PRIMARY KEY,
        reporter_id  INT          NOT NULL,
        content_type VARCHAR(20)  NOT NULL,
        content_id   INT          NOT NULL,
        reason       VARCHAR(100) NULL,
        created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_content_reports_reporter (reporter_id),
        INDEX idx_content_reports_content  (content_type, content_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS content_reports`);
  }
}
