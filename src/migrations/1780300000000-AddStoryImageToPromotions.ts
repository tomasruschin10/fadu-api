import { MigrationInterface, QueryRunner } from "typeorm";

export class AddStoryImageToPromotions1780300000000 implements MigrationInterface {
    name = 'AddStoryImageToPromotions1780300000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        const tryQuery = async (sql: string) => {
            try { await queryRunner.query(sql); } catch (e) {
                const msg = (e as any).message ?? '';
                if (!msg.includes('Duplicate column name') &&
                    !msg.includes('Duplicate key name') &&
                    !msg.includes('Duplicate foreign key constraint name') &&
                    !msg.includes('already exists')) throw e;
            }
        };

        // Columna nullable — las filas existentes quedan con NULL (backward compat)
        await tryQuery(
            `ALTER TABLE \`promotions\` ADD \`story_image_id\` int NULL`
        );

        // FK hacia images, ON DELETE SET NULL (igual que image_id)
        await tryQuery(
            `ALTER TABLE \`promotions\` ADD CONSTRAINT \`FK_promotions_story_image_id\` ` +
            `FOREIGN KEY (\`story_image_id\`) REFERENCES \`images\`(\`id\`) ON DELETE SET NULL`
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE \`promotions\` DROP FOREIGN KEY \`FK_promotions_story_image_id\``
        );
        await queryRunner.query(
            `ALTER TABLE \`promotions\` DROP COLUMN \`story_image_id\``
        );
    }
}
