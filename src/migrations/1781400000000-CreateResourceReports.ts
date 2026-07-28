import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateResourceReports1781400000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS resource_reports (
        id          INT AUTO_INCREMENT PRIMARY KEY,
        resource_id INT         NOT NULL,
        user_id     INT         NOT NULL,
        reason      VARCHAR(50) NOT NULL,
        created_at  TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY uq_resource_user (resource_id, user_id),
        INDEX idx_resource_reports_resource (resource_id),
        INDEX idx_resource_reports_user    (user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS resource_reports`);
  }
}
