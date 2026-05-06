import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateNewsletterTables1778200000000 implements MigrationInterface {
  name = "CreateNewsletterTables1778200000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE TABLE IF NOT EXISTS `newsletter_unsubscribed` (" +
        "`id` int NOT NULL AUTO_INCREMENT, " +
        "`email` varchar(255) NOT NULL, " +
        "`created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
        "UNIQUE KEY `uq_newsletter_unsub_email` (`email`), " +
        "PRIMARY KEY (`id`)" +
        ") ENGINE=InnoDB",
    );

    await queryRunner.query(
      "CREATE TABLE IF NOT EXISTS `newsletter_logs` (" +
        "`id` int NOT NULL AUTO_INCREMENT, " +
        "`sent_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
        "`recipients_count` int NOT NULL DEFAULT 0, " +
        "`success_count` int NOT NULL DEFAULT 0, " +
        "`fail_count` int NOT NULL DEFAULT 0, " +
        "`content_preview` varchar(500) NULL, " +
        "PRIMARY KEY (`id`)" +
        ") ENGINE=InnoDB",
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP TABLE `newsletter_logs`");
    await queryRunner.query("DROP TABLE `newsletter_unsubscribed`");
  }
}
