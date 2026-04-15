import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateNotificationsTables1760100000000
  implements MigrationInterface
{
  name = "CreateNotificationsTables1760100000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE TABLE `weekly_push_log` (" +
        "`id` int NOT NULL AUTO_INCREMENT, " +
        "`user_id` int NOT NULL, " +
        "`week_start` date NOT NULL, " +
        "`push_count` int NOT NULL DEFAULT 0, " +
        "`created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
        "UNIQUE KEY `uq_weekly_push_user_week` (`user_id`, `week_start`), " +
        "PRIMARY KEY (`id`), " +
        "CONSTRAINT `FK_weekly_push_user` FOREIGN KEY (`user_id`) " +
        "REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE" +
        ") ENGINE=InnoDB",
    );

    await queryRunner.query(
      "CREATE TABLE `notification_log` (" +
        "`id` int NOT NULL AUTO_INCREMENT, " +
        "`user_id` int NOT NULL, " +
        "`type` varchar(40) NOT NULL, " +
        "`reference_id` int NULL, " +
        "`was_push` tinyint(1) NOT NULL DEFAULT 0, " +
        "`sent_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
        "INDEX `idx_notif_log_user_sent` (`user_id`, `sent_at`), " +
        "PRIMARY KEY (`id`), " +
        "CONSTRAINT `FK_notif_log_user` FOREIGN KEY (`user_id`) " +
        "REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE" +
        ") ENGINE=InnoDB",
    );

    await queryRunner.query(
      "CREATE TABLE `in_app_notifications` (" +
        "`id` int NOT NULL AUTO_INCREMENT, " +
        "`user_id` int NOT NULL, " +
        "`title` varchar(255) NOT NULL, " +
        "`body` text NOT NULL, " +
        "`type` enum('academic','material','opinion','job','personal','manual') NOT NULL, " +
        "`reference_id` int NULL, " +
        "`read` tinyint(1) NOT NULL DEFAULT 0, " +
        "`created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
        "INDEX `idx_in_app_user_created` (`user_id`, `created_at`), " +
        "INDEX `idx_in_app_user_unread` (`user_id`, `read`), " +
        "PRIMARY KEY (`id`), " +
        "CONSTRAINT `FK_in_app_user` FOREIGN KEY (`user_id`) " +
        "REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE" +
        ") ENGINE=InnoDB",
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP TABLE `in_app_notifications`");
    await queryRunner.query("DROP TABLE `notification_log`");
    await queryRunner.query("DROP TABLE `weekly_push_log`");
  }
}
