import { MigrationInterface, QueryRunner } from "typeorm";

export class AddLastLoginToUsers1780800000000 implements MigrationInterface {
    name = 'AddLastLoginToUsers1780800000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        const tryQuery = async (sql: string) => {
            try { await queryRunner.query(sql); } catch (e) {
                const msg = (e as any).message ?? '';
                if (!msg.includes('Duplicate column name') &&
                    !msg.includes('Duplicate key name') &&
                    !msg.includes('already exists')) throw e;
            }
        };

        await tryQuery(`ALTER TABLE \`users\` ADD \`last_login\` timestamp NULL`);

        // Backfill: only run if action_types table and 'LOGIN' type exist
        const tableRows: any[] = await queryRunner.query(
            `SELECT COUNT(*) AS cnt FROM information_schema.TABLES
             WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'action_types'`,
        );
        const tableExists = Number(tableRows?.[0]?.cnt ?? 0) > 0;

        if (!tableExists) {
            console.log('[Migration] action_types table not found — skipping last_login backfill');
            return;
        }

        const typeRows: any[] = await queryRunner.query(
            `SELECT COUNT(*) AS cnt FROM action_types WHERE type = 'LOGIN'`,
        );
        const loginTypeExists = Number(typeRows?.[0]?.cnt ?? 0) > 0;

        if (!loginTypeExists) {
            console.log("[Migration] action_types.type='LOGIN' not found — skipping last_login backfill");
            return;
        }

        await queryRunner.query(`
            UPDATE users u
            INNER JOIN (
                SELECT ua.user_id, MAX(ua.created_at) AS last_login_at
                FROM user_actions ua
                INNER JOIN actions a ON a.id = ua.action_id
                INNER JOIN action_types at2 ON at2.id = a.action_type_id
                WHERE at2.type = 'LOGIN'
                GROUP BY ua.user_id
            ) la ON la.user_id = u.id
            SET u.last_login = la.last_login_at
            WHERE u.last_login IS NULL
        `);

        console.log('[Migration] last_login backfilled from user_actions');
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`last_login\``);
    }
}
