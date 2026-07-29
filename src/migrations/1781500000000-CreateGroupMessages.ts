import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateGroupMessages1781500000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS group_messages (
        id         INT           NOT NULL AUTO_INCREMENT,
        group_id   INT           NOT NULL,
        user_id    INT           NOT NULL,
        body       VARCHAR(2000) NOT NULL,
        created_at TIMESTAMP(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        PRIMARY KEY (id),
        INDEX idx_gm_group_created (group_id, created_at),
        INDEX idx_gm_user (user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS group_messages`);
  }
}
