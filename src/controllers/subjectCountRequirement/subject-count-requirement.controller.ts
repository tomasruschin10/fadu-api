import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { SubjectCountRequirementService } from './subject-count-requirement.service';

@ApiTags('SubjectCountRequirement')
@Controller()
export class SubjectCountRequirementController {
  constructor(private readonly service: SubjectCountRequirementService) {}

  @UseGuards(JwtAuthGuard)
  @Get('subject/:id/count-requirements')
  @ApiResponse({ status: 200, description: 'List count requirements for a subject' })
  async listBySubject(@Param('id', ParseIntPipe) id: number) {
    return this.service.listBySubject(id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('subject-count-requirement/career/:careerId')
  @ApiResponse({ status: 200, description: 'List all count requirements for a career' })
  async listByCareer(@Param('careerId', ParseIntPipe) careerId: number) {
    return this.service.listByCareer(careerId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('subject-count-requirement/check/:subjectId')
  @ApiResponse({ status: 200, description: 'Check if current user meets requirements' })
  async checkUserMeets(
    @Req() req: any,
    @Param('subjectId', ParseIntPipe) subjectId: number,
  ) {
    const userId = req.user?.userId ?? req.user?.id;
    return this.service.checkUserMeets(userId, subjectId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('subject/:id/count-requirement')
  @ApiResponse({ status: 201, description: 'Create count requirement (admin)' })
  async create(
    @Param('id', ParseIntPipe) subjectId: number,
    @Body()
    body: {
      type?: 'min_count';
      quantity: number;
      scope: 'career' | 'category' | 'any';
      category_id?: number;
      description?: string;
    },
  ) {
    return this.service.create({ ...body, subject_id: subjectId });
  }

  @UseGuards(JwtAuthGuard)
  @Put('subject-count-requirement/:id')
  @ApiResponse({ status: 200, description: 'Update count requirement (admin)' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Partial<{ quantity: number; scope: string; category_id: number; description: string }>,
  ) {
    return this.service.update(id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('subject-count-requirement/:id')
  @ApiResponse({ status: 200, description: 'Delete count requirement (admin)' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('subject/create-count-requirements-table')
  @HttpCode(200)
  @ApiResponse({ status: 200, description: 'Create table if not exists' })
  async createTable() {
    const qr = this.service['repo'].manager.connection.createQueryRunner();
    await qr.connect();
    try {
      const tables: any[] = await qr.query(
        "SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'subject_count_requirements'",
      );
      if (tables.length > 0) {
        return { action: 'already_exists' };
      }
      await qr.query(`
        CREATE TABLE subject_count_requirements (
          id INT AUTO_INCREMENT PRIMARY KEY,
          subject_id INT NOT NULL,
          type ENUM('min_count') NOT NULL DEFAULT 'min_count',
          quantity INT NOT NULL,
          scope ENUM('career','category','any') NOT NULL DEFAULT 'category',
          category_id INT NULL,
          description TEXT NULL,
          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NULL ON UPDATE CURRENT_TIMESTAMP,
          INDEX idx_scr_subject (subject_id),
          INDEX idx_scr_category (category_id),
          CONSTRAINT fk_scr_subject FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE,
          CONSTRAINT fk_scr_category FOREIGN KEY (category_id) REFERENCES subject_categories(id) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
      `);
      return { action: 'created' };
    } finally {
      await qr.release();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post('subject/add-min-credits-type')
  @HttpCode(200)
  async addMinCreditsType() {
    const qr = this.service['repo'].manager.connection.createQueryRunner();
    await qr.connect();
    try {
      await qr.query("ALTER TABLE subject_count_requirements MODIFY COLUMN type ENUM('min_count','min_credits') NOT NULL DEFAULT 'min_count'");
      return { action: 'enum_updated' };
    } catch (e: any) {
      if (e?.message?.includes('already')) return { action: 'already_exists' };
      return { action: 'error', message: e?.message };
    } finally {
      await qr.release();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post('subject/add-category-ids-column')
  @HttpCode(200)
  async addCategoryIdsColumn() {
    const qr = this.service['repo'].manager.connection.createQueryRunner();
    await qr.connect();
    try {
      const cols: any[] = await qr.query("SHOW COLUMNS FROM subject_count_requirements LIKE 'category_ids'");
      if (cols.length > 0) return { action: 'already_exists' };
      await qr.query("ALTER TABLE subject_count_requirements ADD COLUMN category_ids JSON NULL AFTER category_id");
      return { action: 'added' };
    } finally {
      await qr.release();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post('subject/reparse-count-requirements-comunicacion-2026-04-21')
  @HttpCode(200)
  async reparseComunicacion(@Body() body?: { dryRun?: boolean }) {
    const dryRun = body?.dryRun === true;
    const qr = this.service['repo'].manager.connection.createQueryRunner();
    await qr.connect();
    if (!dryRun) await qr.startTransaction();

    // Comunicación category IDs
    const CICLO_INICIAL_IDS = [396, 397, 398, 399, 400];
    const TALLERES_PRACTICA_ID = 398;

    const result = {
      dryRun,
      deleted: 0,
      parsed: 0,
      unparseable: [] as { id: number; name: string; info: string }[],
      created: [] as any[],
      backup: [] as any[],
    };

    try {
      // Backup + delete existing
      const existing: any[] = await qr.query(`
        SELECT scr.* FROM subject_count_requirements scr
        INNER JOIN subjects s ON scr.subject_id = s.id
        INNER JOIN subject_categories sc ON s.subject_category_id = sc.id
        WHERE sc.career_id = 123
      `);
      result.backup = existing;

      if (!dryRun && existing.length > 0) {
        await qr.query(`
          DELETE scr FROM subject_count_requirements scr
          INNER JOIN subjects s ON scr.subject_id = s.id
          INNER JOIN subject_categories sc ON s.subject_category_id = sc.id
          WHERE sc.career_id = 123
        `);
      }
      result.deleted = existing.length;

      // Fetch subjects with info
      const subjects: any[] = await qr.query(`
        SELECT s.id, s.name, s.info, s.subject_category_id
        FROM subjects s
        INNER JOIN subject_categories sc ON s.subject_category_id = sc.id
        WHERE sc.career_id = 123 AND s.info IS NOT NULL AND s.info != ''
      `);

      for (const s of subjects) {
        const info = (s.info || '').trim();
        if (!info) continue;

        let quantity: number | null = null;
        let scope: string = 'category';
        let categoryId: number | null = null;
        let categoryIds: number[] | null = null;

        const matchN = info.match(/(\d+)\s+materia/i);
        const matchAll = /todas las materias/i.test(info);
        const matchTalleres = /talleres?\s+de\s+la\s+pr[aá]ctica/i.test(info);
        const matchRecorrido = /recorrido aplicado/i.test(info);
        const matchIntroductorias = /introductorias?\s+del\s+mismo/i.test(info);
        const matchCicloInicial = /ciclo inicial/i.test(info);

        if (matchAll) {
          // "Todas las materias del Ciclo Inicial y del Ciclo Orientado"
          scope = 'career';
          const allCatIds = [...CICLO_INICIAL_IDS, s.subject_category_id];
          const subjectCount: any[] = await qr.query(
            `SELECT COUNT(*) as cnt FROM subjects WHERE subject_category_id IN (${[...new Set(allCatIds)].join(',')})`,
          );
          quantity = Number(subjectCount[0]?.cnt) || 0;
        } else if (matchN && matchTalleres) {
          // "2 materias del Área de los Talleres de la Práctica"
          quantity = parseInt(matchN[1], 10);
          scope = 'category';
          categoryId = TALLERES_PRACTICA_ID;
          categoryIds = [TALLERES_PRACTICA_ID];
        } else if (matchN && matchRecorrido) {
          // "3 materias del recorrido aplicado" — subject's own cycle
          quantity = parseInt(matchN[1], 10);
          scope = 'category';
          categoryId = s.subject_category_id;
          categoryIds = [s.subject_category_id];
        } else if (matchN && matchIntroductorias) {
          // "2 materias Introductorias del mismo Ciclo Orientado"
          quantity = parseInt(matchN[1], 10);
          scope = 'category';
          categoryId = s.subject_category_id;
          categoryIds = [s.subject_category_id];
        } else if (matchN && matchCicloInicial) {
          // "7 materias del Ciclo Inicial" or "10 materias del ciclo inicial"
          quantity = parseInt(matchN[1], 10);
          scope = 'category';
          categoryIds = CICLO_INICIAL_IDS;
          categoryId = CICLO_INICIAL_IDS[0];
        } else if (matchN) {
          // Generic "N materias aprobadas..."
          quantity = parseInt(matchN[1], 10);
          scope = 'category';
          categoryIds = CICLO_INICIAL_IDS;
          categoryId = CICLO_INICIAL_IDS[0];
        } else {
          result.unparseable.push({ id: s.id, name: s.name, info });
          continue;
        }

        quantity = Number(quantity);
        if (!quantity) {
          result.unparseable.push({ id: s.id, name: s.name, info });
          continue;
        }

        if (!dryRun) {
          await qr.query(
            `INSERT INTO subject_count_requirements (subject_id, type, quantity, scope, category_id, category_ids, description, created_at)
             VALUES (?, 'min_count', ?, ?, ?, ?, ?, NOW())`,
            [s.id, quantity, scope, categoryId, categoryIds ? JSON.stringify(categoryIds) : null, info],
          );
        }
        result.created.push({
          subject_id: s.id,
          subject_name: s.name,
          quantity,
          scope,
          category_id: categoryId,
          category_ids: categoryIds,
        });
        result.parsed++;
      }

      if (!dryRun) await qr.commitTransaction();
      return result;
    } catch (e: any) {
      if (!dryRun) await qr.rollbackTransaction();
      return { ...result, parsed: 0, error: e?.message };
    } finally {
      await qr.release();
    }
  }
}
