import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAiUpgradeInterest1760300000000
  implements MigrationInterface
{
  name = "CreateAiUpgradeInterest1760300000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE TABLE `ai_upgrade_interest` (" +
        "`id` int NOT NULL AUTO_INCREMENT, " +
        "`user_id` int NOT NULL, " +
        "`created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
        "INDEX `idx_ai_upgrade_user` (`user_id`), " +
        "PRIMARY KEY (`id`), " +
        "CONSTRAINT `FK_ai_upgrade_user` FOREIGN KEY (`user_id`) " +
        "REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE" +
        ") ENGINE=InnoDB",
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP TABLE `ai_upgrade_interest`");
  }
}
