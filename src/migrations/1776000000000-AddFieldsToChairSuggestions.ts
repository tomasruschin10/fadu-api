import { MigrationInterface, QueryRunner } from "typeorm";

export class AddFieldsToChairSuggestions1776000000000
  implements MigrationInterface
{
  name = "AddFieldsToChairSuggestions1776000000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `chair_suggestions` " +
        "ADD COLUMN `source_url` varchar(500) NULL, " +
        "ADD COLUMN `source` varchar(50) NULL, " +
        "ADD COLUMN `confidence` enum('high','medium','low') NULL",
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `chair_suggestions` " +
        "DROP COLUMN `confidence`, " +
        "DROP COLUMN `source`, " +
        "DROP COLUMN `source_url`",
    );
  }
}
