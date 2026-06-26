import { MigrationInterface, QueryRunner } from "typeorm";

export class AddProfileVisibilityFields1780500000000 implements MigrationInterface {
    name = 'AddProfileVisibilityFields1780500000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        const tryQuery = async (sql: string) => {
            try { await queryRunner.query(sql); } catch (e) {
                const msg = (e as any).message ?? '';
                if (!msg.includes('Duplicate column name') &&
                    !msg.includes('Duplicate key name') &&
                    !msg.includes('already exists')) throw e;
            }
        };

        await tryQuery(`ALTER TABLE \`users\` ADD \`birthdate\` date NULL`);
        await tryQuery(`ALTER TABLE \`users\` ADD \`linkedin\` varchar(255) NULL`);
        await tryQuery(`ALTER TABLE \`users\` ADD \`behance\` varchar(255) NULL`);
        // tinyint NOT NULL DEFAULT 0 — todos los usuarios existentes quedan con is_visible=false
        await tryQuery(`ALTER TABLE \`users\` ADD \`is_visible\` tinyint NOT NULL DEFAULT 0`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`is_visible\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`behance\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`linkedin\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`birthdate\``);
    }
}
