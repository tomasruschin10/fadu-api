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
  @Post('subject/parse-info-to-count-requirements-comunicacion-2026-04-21')
  @HttpCode(200)
  async parseComunicacion(@Body() body?: { dryRun?: boolean }) {
    const dryRun = body?.dryRun === true;
    const qr = this.service['repo'].manager.connection.createQueryRunner();
    await qr.connect();

    const subjects: any[] = await qr.query(`
      SELECT s.id, s.name, s.info, s.subject_category_id, sc.name as cat_name, sc.career_id
      FROM subjects s
      INNER JOIN subject_categories sc ON s.subject_category_id = sc.id
      WHERE sc.career_id = 123 AND s.info IS NOT NULL AND s.info != ''
    `);

    const categories: any[] = await qr.query(`
      SELECT id, name FROM subject_categories WHERE career_id = 123
    `);
    const catByName: Record<string, number> = {};
    for (const c of categories) {
      catByName[c.name.toLowerCase().trim()] = c.id;
    }

    const result = {
      dryRun,
      parsed: 0,
      skipped: 0,
      alreadyExists: 0,
      unparseable: [] as { id: number; name: string; info: string }[],
      created: [] as any[],
    };

    if (!dryRun) await qr.startTransaction();

    try {
      for (const s of subjects) {
        const info = (s.info || '').trim();
        if (!info) { result.skipped++; continue; }

        let quantity: number | null = null;
        let scope: string = 'category';
        let categoryId: number | null = null;
        let description = info;

        const matchN = info.match(/(\d+)\s+materia/i);
        const matchAll = /todas las materias/i.test(info);
        const matchRecorrido = /recorrido aplicado/i.test(info);
        const matchCicloInicial = /ciclo inicial/i.test(info);
        const matchCicloOrientado = /ciclo orientado/i.test(info);
        const matchEspecificas = /asignaturas?\s+espec[ií]ficas?/i.test(info);
        const matchSeminarios = /seminarios?\s+(ad hoc|optativo)/i.test(info);
        const matchIntroductorias = /introductorias?\s+del\s+mismo/i.test(info);

        if (matchAll && matchCicloInicial) {
          const cicloInicialCats = categories.filter(
            (c) => c.name.toLowerCase().includes('ciclo inicial') || c.name.toLowerCase().includes('tronco común'),
          );
          const cicloOrientadoCats = categories.filter(
            (c) => c.name.toLowerCase().includes('orientado') || c.name.toLowerCase().includes('orientación'),
          );
          const allCatIds = [...cicloInicialCats, ...cicloOrientadoCats].map((c) => c.id);

          const subjectCount: any[] = await qr.query(
            `SELECT COUNT(*) as cnt FROM subjects WHERE subject_category_id IN (${allCatIds.join(',') || '0'})`,
          );
          quantity = Number(subjectCount[0]?.cnt) || 0;
          scope = 'career';
        } else if (matchN && matchRecorrido) {
          quantity = parseInt(matchN[1], 10);
          scope = 'category';
          const recorridoCat = categories.find((c) =>
            c.name.toLowerCase().includes('recorrido') || c.name.toLowerCase().includes('aplicado'),
          );
          categoryId = recorridoCat?.id || null;
          if (!categoryId) {
            categoryId = s.subject_category_id;
          }
        } else if (matchN && matchEspecificas) {
          quantity = parseInt(matchN[1], 10);
          scope = 'category';
          const especCat = categories.find((c) =>
            c.name.toLowerCase().includes('específica') || c.name.toLowerCase().includes('especifica'),
          );
          categoryId = especCat?.id || s.subject_category_id;
        } else if (matchN && matchSeminarios) {
          quantity = parseInt(matchN[1], 10);
          scope = 'category';
          categoryId = s.subject_category_id;
        } else if (matchN && matchIntroductorias) {
          quantity = parseInt(matchN[1], 10);
          scope = 'category';
          categoryId = s.subject_category_id;
        } else if (matchN) {
          quantity = parseInt(matchN[1], 10);
          scope = 'category';
          categoryId = s.subject_category_id;
        } else {
          result.unparseable.push({ id: s.id, name: s.name, info });
          continue;
        }

        quantity = Number(quantity);
        if (!quantity || quantity === 0) {
          result.unparseable.push({ id: s.id, name: s.name, info });
          continue;
        }

        const exists = await qr.query(
          'SELECT id FROM subject_count_requirements WHERE subject_id = ? AND type = ? AND quantity = ? LIMIT 1',
          [s.id, 'min_count', quantity],
        );
        if (exists.length > 0) {
          result.alreadyExists++;
          continue;
        }

        if (!dryRun) {
          await qr.query(
            `INSERT INTO subject_count_requirements (subject_id, type, quantity, scope, category_id, description, created_at)
             VALUES (?, 'min_count', ?, ?, ?, ?, NOW())`,
            [s.id, quantity, scope, categoryId, description],
          );
        }
        result.created.push({
          subject_id: s.id,
          subject_name: s.name,
          quantity,
          scope,
          category_id: categoryId,
          description,
        });
        result.parsed++;
      }

      if (!dryRun) await qr.commitTransaction();
      return result;
    } catch (e: any) {
      if (!dryRun) await qr.rollbackTransaction();
      return { ...result, error: e?.message };
    } finally {
      await qr.release();
    }
  }
}
