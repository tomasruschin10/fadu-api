import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAudienceTables1780900000000 implements MigrationInterface {
    name = 'CreateAudienceTables1780900000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS \`audience_campaigns\` (
                \`id\` INT AUTO_INCREMENT PRIMARY KEY,
                \`channel\` ENUM('push', 'email') NOT NULL,
                \`tipo\` VARCHAR(50) NULL,
                \`filters_json\` TEXT NOT NULL,
                \`recipient_count\` INT NOT NULL DEFAULT 0,
                \`success_count\` INT NOT NULL DEFAULT 0,
                \`fail_count\` INT NOT NULL DEFAULT 0,
                \`sent_by\` INT NULL,
                \`dry_run\` TINYINT NOT NULL DEFAULT 0,
                \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS \`email_queue\` (
                \`id\` INT AUTO_INCREMENT PRIMARY KEY,
                \`subject\` VARCHAR(255) NOT NULL,
                \`html_content\` MEDIUMTEXT NOT NULL,
                \`tipo\` VARCHAR(50) NOT NULL DEFAULT 'servicio',
                \`remaining_recipients\` MEDIUMTEXT NOT NULL,
                \`batch_size\` INT NOT NULL DEFAULT 300,
                \`status\` ENUM('pending', 'completed', 'failed') NOT NULL DEFAULT 'pending',
                \`created_by\` INT NULL,
                \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                INDEX \`idx_email_queue_status\` (\`status\`)
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS \`email_queue\``);
        await queryRunner.query(`DROP TABLE IF EXISTS \`audience_campaigns\``);
    }
}
