import { MigrationInterface, QueryRunner } from "typeorm";

export class AddConsentFieldsToUsers1780700000000 implements MigrationInterface {
    name = 'AddConsentFieldsToUsers1780700000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        const tryQuery = async (sql: string) => {
            try { await queryRunner.query(sql); } catch (e) {
                const msg = (e as any).message ?? '';
                if (!msg.includes('Duplicate column name') &&
                    !msg.includes('Duplicate key name') &&
                    !msg.includes('already exists')) throw e;
            }
        };

        // terms_accepted_at: NULL for existing users — no retroactive consent
        await tryQuery(`ALTER TABLE \`users\` ADD \`terms_accepted_at\` timestamp NULL`);
        // marketing_consent: default false for existing users
        await tryQuery(`ALTER TABLE \`users\` ADD \`marketing_consent\` tinyint NOT NULL DEFAULT 0`);
        // marketing_consent_at: NULL for existing users
        await tryQuery(`ALTER TABLE \`users\` ADD \`marketing_consent_at\` timestamp NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`marketing_consent_at\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`marketing_consent\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`terms_accepted_at\``);
    }
}
