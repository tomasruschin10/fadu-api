import {MigrationInterface, QueryRunner} from "typeorm";

export class AddFacultyToTables1754007248227 implements MigrationInterface {
    name = 'AddFacultyToTables1754007248227'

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
        await tryQuery(`ALTER TABLE \`events\` ADD \`faculty_id\` int NULL`);
        await tryQuery(`ALTER TABLE \`modals\` ADD \`faculty_id\` int NULL`);
        await tryQuery(`ALTER TABLE \`posts\` ADD \`faculty_id\` int NULL`);
        await tryQuery(`ALTER TABLE \`threads\` ADD \`faculty_id\` int NULL`);
        await tryQuery(`ALTER TABLE \`subject_categories\` ADD \`faculty_id\` int NULL`);
        await tryQuery(`ALTER TABLE \`subjects\` ADD \`faculty_id\` int NULL`);
        await tryQuery(`ALTER TABLE \`advertisements\` ADD \`faculty_id\` int NULL`);
        await tryQuery(`ALTER TABLE \`offers\` ADD \`faculty_id\` int NULL`);
        await tryQuery(`ALTER TABLE \`careers\` ADD \`faculty_id\` int NULL`);
        await tryQuery(`ALTER TABLE \`events\` ADD CONSTRAINT \`FK_33f03088041cd0dded147427991\` FOREIGN KEY (\`faculty_id\`) REFERENCES \`faculties\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await tryQuery(`ALTER TABLE \`modals\` ADD CONSTRAINT \`FK_d6fbcf44a0a1fde899469b63c5e\` FOREIGN KEY (\`faculty_id\`) REFERENCES \`faculties\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await tryQuery(`ALTER TABLE \`posts\` ADD CONSTRAINT \`FK_92f16f2ce5baf8b68d4850e4540\` FOREIGN KEY (\`faculty_id\`) REFERENCES \`faculties\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await tryQuery(`ALTER TABLE \`threads\` ADD CONSTRAINT \`FK_b66e43580053c136a02b91157fe\` FOREIGN KEY (\`faculty_id\`) REFERENCES \`faculties\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await tryQuery(`ALTER TABLE \`subject_categories\` ADD CONSTRAINT \`FK_03c9eec4b763f92a675beb28381\` FOREIGN KEY (\`faculty_id\`) REFERENCES \`faculties\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await tryQuery(`ALTER TABLE \`subjects\` ADD CONSTRAINT \`FK_c67e26616875c3ea8dea66e99f0\` FOREIGN KEY (\`faculty_id\`) REFERENCES \`faculties\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await tryQuery(`ALTER TABLE \`advertisements\` ADD CONSTRAINT \`FK_d663e678cd8cf9aa434b0093bab\` FOREIGN KEY (\`faculty_id\`) REFERENCES \`faculties\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await tryQuery(`ALTER TABLE \`offers\` ADD CONSTRAINT \`FK_c3c9e87b3c9165e47a087894b7f\` FOREIGN KEY (\`faculty_id\`) REFERENCES \`faculties\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await tryQuery(`ALTER TABLE \`careers\` ADD CONSTRAINT \`FK_4af5b56f9ae9aa20cb082aa17cf\` FOREIGN KEY (\`faculty_id\`) REFERENCES \`faculties\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await tryQuery(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_a0842240f363f156f8ee9377fad\` FOREIGN KEY (\`faculty_id\`) REFERENCES \`faculties\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_a0842240f363f156f8ee9377fad\``);
        await queryRunner.query(`ALTER TABLE \`careers\` DROP FOREIGN KEY \`FK_4af5b56f9ae9aa20cb082aa17cf\``);
        await queryRunner.query(`ALTER TABLE \`offers\` DROP FOREIGN KEY \`FK_c3c9e87b3c9165e47a087894b7f\``);
        await queryRunner.query(`ALTER TABLE \`advertisements\` DROP FOREIGN KEY \`FK_d663e678cd8cf9aa434b0093bab\``);
        await queryRunner.query(`ALTER TABLE \`subjects\` DROP FOREIGN KEY \`FK_c67e26616875c3ea8dea66e99f0\``);
        await queryRunner.query(`ALTER TABLE \`subject_categories\` DROP FOREIGN KEY \`FK_03c9eec4b763f92a675beb28381\``);
        await queryRunner.query(`ALTER TABLE \`threads\` DROP FOREIGN KEY \`FK_b66e43580053c136a02b91157fe\``);
        await queryRunner.query(`ALTER TABLE \`posts\` DROP FOREIGN KEY \`FK_92f16f2ce5baf8b68d4850e4540\``);
        await queryRunner.query(`ALTER TABLE \`modals\` DROP FOREIGN KEY \`FK_d6fbcf44a0a1fde899469b63c5e\``);
        await queryRunner.query(`ALTER TABLE \`events\` DROP FOREIGN KEY \`FK_33f03088041cd0dded147427991\``);
        await queryRunner.query(`ALTER TABLE \`careers\` DROP COLUMN \`faculty_id\``);
        await queryRunner.query(`ALTER TABLE \`offers\` DROP COLUMN \`faculty_id\``);
        await queryRunner.query(`ALTER TABLE \`advertisements\` DROP COLUMN \`faculty_id\``);
        await queryRunner.query(`ALTER TABLE \`subjects\` DROP COLUMN \`faculty_id\``);
        await queryRunner.query(`ALTER TABLE \`subject_categories\` DROP COLUMN \`faculty_id\``);
        await queryRunner.query(`ALTER TABLE \`threads\` DROP COLUMN \`faculty_id\``);
        await queryRunner.query(`ALTER TABLE \`posts\` DROP COLUMN \`faculty_id\``);
        await queryRunner.query(`ALTER TABLE \`modals\` DROP COLUMN \`faculty_id\``);
        await queryRunner.query(`ALTER TABLE \`events\` DROP COLUMN \`faculty_id\``);
    }

}
