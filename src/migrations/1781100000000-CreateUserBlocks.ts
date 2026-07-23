import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUserBlocks1781100000000 implements MigrationInterface {
  name = 'CreateUserBlocks1781100000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'CREATE TABLE `user_blocks` (' +
        '`id` int NOT NULL AUTO_INCREMENT, ' +
        '`blocker_id` int NOT NULL, ' +
        '`blocked_id` int NOT NULL, ' +
        '`created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, ' +
        'UNIQUE KEY `uq_user_blocks` (`blocker_id`, `blocked_id`), ' +
        'INDEX `idx_user_blocks_blocker` (`blocker_id`), ' +
        'INDEX `idx_user_blocks_blocked` (`blocked_id`), ' +
        'PRIMARY KEY (`id`)' +
        ') ENGINE=InnoDB',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE `user_blocks`');
  }
}
