import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUserEvents1760000000000 implements MigrationInterface {
  name = "CreateUserEvents1760000000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE TABLE `user_events` (" +
        "`id` int NOT NULL AUTO_INCREMENT, " +
        "`user_id` int NOT NULL, " +
        "`title` varchar(255) NOT NULL, " +
        "`type` enum('parcial','tp','final','estudio','cursada','otro') NOT NULL, " +
        "`subject_id` int NULL, " +
        "`event_date` date NOT NULL, " +
        "`event_time` time NULL, " +
        "`notes` text NULL, " +
        "`created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
        "`updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, " +
        "INDEX `idx_user_events_user_date` (`user_id`, `event_date`), " +
        "PRIMARY KEY (`id`)" +
        ") ENGINE=InnoDB",
    );
    await queryRunner.query(
      "ALTER TABLE `user_events` ADD CONSTRAINT `FK_user_events_user_id` " +
        "FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE",
    );
    await queryRunner.query(
      "ALTER TABLE `user_events` ADD CONSTRAINT `FK_user_events_subject_id` " +
        "FOREIGN KEY (`subject_id`) REFERENCES `subjects`(`id`) ON DELETE SET NULL ON UPDATE CASCADE",
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `user_events` DROP FOREIGN KEY `FK_user_events_subject_id`",
    );
    await queryRunner.query(
      "ALTER TABLE `user_events` DROP FOREIGN KEY `FK_user_events_user_id`",
    );
    await queryRunner.query("DROP TABLE `user_events`");
  }
}
