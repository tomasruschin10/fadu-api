import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUniversityWaitlist1781800000000 implements MigrationInterface {
  name = 'CreateUniversityWaitlist1781800000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`university_waitlist\` (
        \`id\`              INT          NOT NULL AUTO_INCREMENT,
        \`email\`           VARCHAR(255) NOT NULL,
        \`university_slug\` VARCHAR(64)  NOT NULL,
        \`created_at\`      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`),
        UNIQUE KEY \`uq_university_waitlist_email_uni\` (\`email\`, \`university_slug\`),
        INDEX \`idx_university_waitlist_uni\` (\`university_slug\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS \`university_waitlist\``);
  }
}
