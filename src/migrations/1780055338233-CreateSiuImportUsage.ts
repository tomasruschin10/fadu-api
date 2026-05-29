import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateSiuImportUsage1780055338233 implements MigrationInterface {
  name = "CreateSiuImportUsage1780055338233";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE TABLE IF NOT EXISTS `siu_import_usage` (" +
        "`user_id` int NOT NULL, " +
        "`count_lifetime` int NOT NULL DEFAULT 0, " +
        "`count_today` int NOT NULL DEFAULT 0, " +
        "`last_reset_at` timestamp NULL DEFAULT NULL, " +
        "`created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
        "`updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, " +
        "PRIMARY KEY (`user_id`), " +
        "CONSTRAINT `FK_siu_import_usage_user` FOREIGN KEY (`user_id`) " +
        "REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE" +
        ") ENGINE=InnoDB",
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP TABLE `siu_import_usage`");
  }
}
