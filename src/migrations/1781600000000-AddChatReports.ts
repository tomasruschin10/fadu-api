import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddChatReports1781600000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE group_messages
        ADD COLUMN hidden TINYINT(1) NOT NULL DEFAULT 0
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS group_message_reports (
        id         INT         NOT NULL AUTO_INCREMENT,
        message_id INT         NOT NULL,
        user_id    INT         NOT NULL,
        reason     VARCHAR(50) NOT NULL,
        created_at TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY uq_gmr_message_user (message_id, user_id),
        INDEX idx_gmr_message (message_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS group_message_reports`);
    await queryRunner.query(`ALTER TABLE group_messages DROP COLUMN hidden`);
  }
}
