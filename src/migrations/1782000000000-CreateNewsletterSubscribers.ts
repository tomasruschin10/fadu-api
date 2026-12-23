import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateNewsletterSubscribers1782000000000 implements MigrationInterface {
  name = "CreateNewsletterSubscribers1782000000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`newsletter_subscribers\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`email\` VARCHAR(255) NOT NULL,
        \`source\` VARCHAR(40) NOT NULL DEFAULT 'unknown',
        \`path\` VARCHAR(255) NULL,
        \`active\` TINYINT(1) NOT NULL DEFAULT 1,
        \`created_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`),
        UNIQUE INDEX \`uq_newsletter_email\` (\`email\`),
        INDEX \`idx_newsletter_source\` (\`source\`)
      ) ENGINE=InnoDB;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP TABLE IF EXISTS `newsletter_subscribers`;");
  }
}
