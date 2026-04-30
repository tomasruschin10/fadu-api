import { MigrationInterface, QueryRunner } from "typeorm";

export class AddLastSeenAtToJobOffers1776100000000 implements MigrationInterface {
  name = "AddLastSeenAtToJobOffers1776100000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `job_offers` ADD COLUMN `last_seen_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP",
    );

    // Backfill: seed last_seen_at from created_at so existing offers are not
    // immediately deactivated by the next deactivateOlderThan() run.
    await queryRunner.query(
      "UPDATE `job_offers` SET `last_seen_at` = `created_at` WHERE `last_seen_at` IS NULL",
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `job_offers` DROP COLUMN `last_seen_at`",
    );
  }
}
