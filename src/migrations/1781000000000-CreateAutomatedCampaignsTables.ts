import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAutomatedCampaignsTables1781000000000 implements MigrationInterface {
    name = 'CreateAutomatedCampaignsTables1781000000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS \`automated_campaigns\` (
                \`id\` INT AUTO_INCREMENT PRIMARY KEY,
                \`name\` VARCHAR(255) NOT NULL,
                \`channel\` ENUM('push','email','both') NOT NULL,
                \`tipo\` ENUM('servicio','promocional') NOT NULL DEFAULT 'servicio',
                \`trigger_type\` ENUM('delay_after_signup','inactivity','fixed_date','manual') NOT NULL,
                \`trigger_value\` VARCHAR(50) NULL,
                \`extra_filters\` TEXT NULL,
                \`push_title\` VARCHAR(255) NULL,
                \`push_body\` VARCHAR(1000) NULL,
                \`push_deep_link\` VARCHAR(500) NULL,
                \`email_subject\` VARCHAR(255) NULL,
                \`email_html\` MEDIUMTEXT NULL,
                \`active\` TINYINT NOT NULL DEFAULT 1,
                \`max_sends_per_user\` INT NOT NULL DEFAULT 1,
                \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS \`campaign_sends\` (
                \`id\` INT AUTO_INCREMENT PRIMARY KEY,
                \`campaign_id\` INT NOT NULL,
                \`user_id\` INT NOT NULL,
                \`channel\` ENUM('push','email') NOT NULL,
                \`sent_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE KEY \`uq_campaign_user_channel\` (\`campaign_id\`, \`user_id\`, \`channel\`),
                INDEX \`idx_user_channel_date\` (\`user_id\`, \`channel\`, \`sent_at\`),
                FOREIGN KEY (\`campaign_id\`) REFERENCES \`automated_campaigns\`(\`id\`) ON DELETE CASCADE
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS \`campaign_sends\``);
        await queryRunner.query(`DROP TABLE IF EXISTS \`automated_campaigns\``);
    }
}
