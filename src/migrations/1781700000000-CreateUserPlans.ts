import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUserPlans1781700000000 implements MigrationInterface {
  name = 'CreateUserPlans1781700000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`user_plans\` (
        \`id\`                   INT          NOT NULL AUTO_INCREMENT,
        \`user_id\`              INT          NOT NULL,
        \`career_id\`            INT          NOT NULL,
        \`name\`                 VARCHAR(100) NULL,
        \`target_years\`         INT          NOT NULL,
        \`approved_subject_ids\` JSON         NOT NULL,
        \`plan_snapshot\`        JSON         NOT NULL,
        \`created_at\`           TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
        \`updated_at\`           TIMESTAMP    NULL     DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`),
        INDEX \`idx_user_plans_user_id\` (\`user_id\`),
        INDEX \`idx_user_plans_career_id\` (\`career_id\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS \`user_plans\``);
  }
}
