import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAiPublicUsage1780600000000 implements MigrationInterface {
  name = "CreateAiPublicUsage1780600000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE TABLE IF NOT EXISTS `ai_public_usage` (" +
        "`date` DATE NOT NULL, " +
        "`count` INT NOT NULL DEFAULT 0, " +
        "PRIMARY KEY (`date`)" +
        ") ENGINE=InnoDB",
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP TABLE `ai_public_usage`");
  }
}
