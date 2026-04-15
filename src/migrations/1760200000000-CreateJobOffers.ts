import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateJobOffers1760200000000 implements MigrationInterface {
  name = "CreateJobOffers1760200000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE TABLE `job_offers` (" +
        "`id` int NOT NULL AUTO_INCREMENT, " +
        "`title` varchar(255) NOT NULL, " +
        "`company` varchar(255) NULL, " +
        "`location` varchar(255) NULL, " +
        "`description` text NULL, " +
        "`url` varchar(500) NOT NULL, " +
        "`source` enum('google_jobs','linkedin','zonajobs','manual') NOT NULL, " +
        "`source_id` varchar(255) NULL, " +
        "`faculty_ids` json NULL, " +
        "`career_ids` json NULL, " +
        "`is_active` tinyint(1) NOT NULL DEFAULT 1, " +
        "`created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
        "UNIQUE KEY `unique_source` (`source`, `source_id`), " +
        "INDEX `idx_job_offers_active_created` (`is_active`, `created_at`), " +
        "PRIMARY KEY (`id`)" +
        ") ENGINE=InnoDB",
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP TABLE `job_offers`");
  }
}
