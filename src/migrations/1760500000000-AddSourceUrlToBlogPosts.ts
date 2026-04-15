import { MigrationInterface, QueryRunner } from "typeorm";

export class AddSourceUrlToBlogPosts1760500000000
  implements MigrationInterface
{
  name = "AddSourceUrlToBlogPosts1760500000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `blog_posts` " +
        "ADD COLUMN `source_url` varchar(500) NULL AFTER `cover_image_url`, " +
        "ADD UNIQUE KEY `uq_blog_posts_source_url` (`source_url`)",
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `blog_posts` " +
        "DROP KEY `uq_blog_posts_source_url`, " +
        "DROP COLUMN `source_url`",
    );
  }
}
