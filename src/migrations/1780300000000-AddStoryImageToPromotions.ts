import { MigrationInterface, QueryRunner } from "typeorm";

export class AddStoryImageToPromotions1780300000000 implements MigrationInterface {
    name = 'AddStoryImageToPromotions1780300000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        const tryQuery = async (sql: string) => {
            try { await queryRunner.query(sql); } catch (e) {
                const msg = (e as any).message ?? '';
                if (!msg.includes('Duplicate column name') &&
                    !msg.includes('Duplicate key name') &&
                    !msg.includes('already exists')) throw e;
            }
        };

        // Columna nullable — las filas existentes quedan con NULL (backward compat)
        // FK omitida: fadu_prod no tiene privilegio REFERENCES en DO Managed DB.
        // TypeORM resuelve el JOIN via @ManyToOne/@JoinColumn sin FK a nivel DB.
        await tryQuery(
            `ALTER TABLE \`promotions\` ADD \`story_image_id\` int NULL`
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE \`promotions\` DROP COLUMN \`story_image_id\``
        );
    }
}
