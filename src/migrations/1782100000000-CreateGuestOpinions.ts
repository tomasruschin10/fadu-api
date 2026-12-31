import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateGuestOpinions1782100000000 implements MigrationInterface {
  name = 'CreateGuestOpinions1782100000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`guest_opinions\` (
        \`id\`          INT          NOT NULL AUTO_INCREMENT,
        \`subject_id\`  INT          NOT NULL,
        \`professor\`   VARCHAR(80)  NOT NULL,
        \`description\` TEXT         NOT NULL,
        \`source\`      VARCHAR(40)  NULL,
        \`status\`      VARCHAR(10)  NOT NULL DEFAULT 'pending',
        \`opinion_id\`  INT          NULL,
        \`created_at\`  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`),
        INDEX \`idx_guest_opinions_status\` (\`status\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS \`guest_opinions\``);
  }
}
