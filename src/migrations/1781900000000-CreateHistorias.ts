import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateHistorias1781900000000 implements MigrationInterface {
  name = "CreateHistorias1781900000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`historias\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`nombre\` VARCHAR(120) NOT NULL,
        \`carrera\` VARCHAR(120) NOT NULL,
        \`facultad\` VARCHAR(160) NULL,
        \`email\` VARCHAR(255) NOT NULL,
        \`historia\` TEXT NOT NULL,
        \`publicar\` TINYINT(1) NOT NULL DEFAULT 1,
        \`published\` TINYINT(1) NOT NULL DEFAULT 0,
        \`created_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (\`id\`),
        INDEX \`idx_historias_published\` (\`published\`),
        INDEX \`idx_historias_created\` (\`created_at\`)
      ) ENGINE=InnoDB;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP TABLE IF EXISTS `historias`;");
  }
}
