import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateStudyGroups1781300000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS study_groups (
        id INT NOT NULL AUTO_INCREMENT,
        subject_id INT NOT NULL,
        semester VARCHAR(10) NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY idx_study_groups_subject_semester (subject_id, semester)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS study_group_members (
        id INT NOT NULL AUTO_INCREMENT,
        group_id INT NOT NULL,
        user_id INT NOT NULL,
        joined_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY idx_sgm_group_user (group_id, user_id),
        KEY idx_sgm_user (user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS study_group_members`);
    await queryRunner.query(`DROP TABLE IF EXISTS study_groups`);
  }
}
