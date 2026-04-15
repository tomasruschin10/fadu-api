import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAndroidWaitlistAndBlogPosts1760400000000
  implements MigrationInterface
{
  name = "CreateAndroidWaitlistAndBlogPosts1760400000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "CREATE TABLE `android_waitlist` (" +
        "`id` int NOT NULL AUTO_INCREMENT, " +
        "`email` varchar(255) NOT NULL, " +
        "`created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
        "UNIQUE KEY `uq_android_waitlist_email` (`email`), " +
        "PRIMARY KEY (`id`)" +
        ") ENGINE=InnoDB",
    );

    await queryRunner.query(
      "CREATE TABLE `blog_posts` (" +
        "`id` int NOT NULL AUTO_INCREMENT, " +
        "`title` varchar(255) NOT NULL, " +
        "`slug` varchar(255) NOT NULL, " +
        "`excerpt` text NULL, " +
        "`content` longtext NOT NULL, " +
        "`cover_image_url` varchar(500) NULL, " +
        "`faculty_id` int NULL, " +
        "`author` varchar(100) NOT NULL DEFAULT 'Muy App', " +
        "`status` enum('draft','published') NOT NULL DEFAULT 'draft', " +
        "`published_at` timestamp NULL, " +
        "`created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
        "`updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, " +
        "`seo_title` varchar(255) NULL, " +
        "`seo_description` varchar(255) NULL, " +
        "UNIQUE KEY `uq_blog_posts_slug` (`slug`), " +
        "INDEX `idx_blog_status_published` (`status`, `published_at`), " +
        "INDEX `idx_blog_faculty` (`faculty_id`), " +
        "PRIMARY KEY (`id`), " +
        "CONSTRAINT `FK_blog_posts_faculty` FOREIGN KEY (`faculty_id`) " +
        "REFERENCES `faculties`(`id`) ON DELETE SET NULL ON UPDATE CASCADE" +
        ") ENGINE=InnoDB",
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP TABLE `blog_posts`");
    await queryRunner.query("DROP TABLE `android_waitlist`");
  }
}
