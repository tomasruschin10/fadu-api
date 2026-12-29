import {Body, Controller, Get, HttpCode, HttpException, HttpStatus, Inject, Post, Request, Response, Res, UseGuards, Put, Param, ParseIntPipe, Delete, Headers, Query, UsePipes, ValidationPipe} from '@nestjs/common';

import { SubjectService } from './subject.service';
import { ApiTags, ApiParam, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard';
import { BodySubjects, subjectBody, subjectUpdateBody } from './interfaces/subject.interfaces';
import * as jwt from 'jsonwebtoken';
import { CreateSubjectsPayloadDto, SubjectResponseDto } from './dto/SubjectDto.dto';
import { Repository } from 'typeorm';
import { SubjectParent } from 'src/models/subjectParent.entity';
import { CORRELATIVES_PAIRS } from './correlatives-data';
import { CLEANUP_NULL_CHAIRS, CLEANUP_LABELS, CLEANUP_CHAIR_DUPES, CLEANUP_CHAIRS_TO_INFO } from './data-cleanup-2026-04-19';
import { AGRO_CHAIRS } from './agro-chairs-data';
import { SOCIALES_CORRELATIVES } from './sociales-correlatives-data';
import { CS_DATOS_148_CORRELATIVES } from './cs-datos-148-correlatives';
import { CS_EDUCACION_168_CORRELATIVES, CS_EDUCACION_168_NAME_FIXES } from './cs-educacion-168-fixes';
import { PODOLOGIA_114_CORRELATIVES } from './podologia-114-correlatives';
import { LETRAS_173_CORRELATIVES } from './letras-173-correlatives';
import { BIBLIO_165_CORRELATIVES, GEOGRAFIA_171_CORRELATIVES, ABOGACIA_81_CORRELATIVES } from './batch-165-171-81-correlatives';
import { YELLOWS_BATCH } from './yellows-batch-correlatives';
import { ING_CREDITS } from './ing-credits-data';
import { ING_COUNT_REQUIREMENTS } from './ing-count-requirements-data';
import { CORRELATIVES_TO_DELETE, LABEL_FIXES, TYPO_FIXES } from './cleanup-data-quality-2026-04-21';
import { Subject as SubjectEntity } from 'src/models/subject.entity';

@ApiTags('Subject')
@Controller('subject')
export class SubjectController {

    constructor(
      private subjectService: SubjectService,
      @Inject('SUBJECT_PARENT_REPOSITORY')
      private readonly subjectParentRepo: Repository<SubjectParent>,
      @Inject('SUBJECT_REPOSITORY')
      private readonly subjectRepo: Repository<SubjectEntity>,
    ) {}

    
    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('create')
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 400, description: 'Incorrect Data'})
    @ApiResponse({status: 200, description: 'Correct Registration', type: SubjectResponseDto})
    async create(@Body() req : any) {
      const createBody: subjectBody = req;
      return await this.subjectService.create(createBody);
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('createMany')
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 400, description: 'Incorrect Data'})
    @ApiResponse({status: 200, description: 'Correct Registration', type: CreateSubjectsPayloadDto})
    async createMany(@Body() body: CreateSubjectsPayloadDto) {
      if (!body.data || body.data.length === 0) {
        throw new HttpException('No subjects provided', HttpStatus.BAD_REQUEST);
      }
      return await this.subjectService.createMany(body.data);
    }

    
    @UseGuards(JwtAuthGuard)
    @Get('all')
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 200, description: 'Correct', type: SubjectResponseDto})
    async getAll(@Headers() header) {
      const data : any = jwt.decode(header.authorization.replace('Bearer ', ''));
      return await this.subjectService.getAll(data.userData.career_id);
    }

    @Get('all/web')
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 200, description: 'Correct', type: SubjectResponseDto})
    async getMany() {
      return await this.subjectService.getMany();
    }

    /**
     * ⚠️ PERMANENTE — el sitemap de faduweb depende de este endpoint.
     * faduweb/src/lib/ssr-api.ts → fetchChairsForSitemap() → GET /subject/meta/chair-stats-list
     * NO borrar ni renombrar sin actualizar ssr-api.ts en faduweb primero.
     */
    @Get('meta/chair-stats-list')
    @ApiResponse({ status: 200, description: 'Chair pairs ≥1 opinion for sitemap — excluye ghost professors' })
    async getChairsForSitemap() {
      return this.subjectService.getChairsForSitemap();
    }

    @Get('meta/correlatives/:id')
    @ApiParam({ name: 'id', required: true, description: 'Subject ID' })
    @ApiResponse({ status: 200, description: 'Prerequisite subjects for this subject (correlativas)' })
    async getCorrelatives(@Param('id', ParseIntPipe) id: number) {
      return this.subjectService.getCorrelatives(id);
    }

    // TODO-TEMPORAL: borrar después de usar las URLs para Search Console
    @Get('meta/top-chairs')
    @ApiResponse({ status: 200, description: 'Top 10 cátedras by opinion count with slugified URLs' })
    async getTopChairs() {
      return this.subjectService.getTopChairs();
    }

    // Ranking de dificultad por materia — promedio de user_subjects.requirement,
    // que es lo que los estudiantes puntúan en la app (1-5). Público, read-only.
    // Lo consume faduweb para la página de materias más difíciles de la UBA.
    @Get('meta/difficulty-ranking')
    @ApiResponse({ status: 200, description: 'Ranking de materias por dificultad segun calificaciones de estudiantes' })
    async getDifficultyRanking(@Request() req: any) {
      const minRaw = parseInt(req?.query?.min, 10);
      const min = Number.isFinite(minRaw) ? Math.max(1, Math.min(500, minRaw)) : 5;
      const rows = await this.subjectRepo.manager.query(
        `SELECT s.id AS id, s.name AS name, s.faculty_id AS faculty_id, f.title AS faculty,
                ROUND(AVG(us.requirement), 2) AS difficulty, COUNT(*) AS votes
         FROM user_subjects us
         JOIN subjects s ON s.id = us.subject_id
         LEFT JOIN faculties f ON f.id = s.faculty_id
         WHERE us.requirement > 0
         GROUP BY us.subject_id
         HAVING COUNT(*) >= ?
         ORDER BY difficulty DESC`,
        [min],
      );
      return rows;
    }

    // Ranking público genérico por eje de calificación de estudiantes.
    // metric ∈ {difficulty, cost, teachers, practical}. La columna sale de un
    // whitelist fijo (no es inyectable). Lo consumen las páginas de faduweb
    // (materias más caras, mejores docentes, más prácticas).
    @Get('meta/subject-ranking')
    @ApiResponse({ status: 200, description: 'Ranking de materias por un eje de calificacion de estudiantes' })
    async getSubjectRanking(@Request() req: any) {
      const COLS: { [k: string]: string } = {
        difficulty: 'requirement',
        cost: 'cost',
        teachers: 'qualityOfTeachers',
        practical: 'practicalJobs',
      };
      const metric = String(req?.query?.metric || 'difficulty');
      const col = COLS[metric] || 'requirement';
      const minRaw = parseInt(req?.query?.min, 10);
      const min = Number.isFinite(minRaw) ? Math.max(1, Math.min(500, minRaw)) : 5;
      const rows = await this.subjectRepo.manager.query(
        `SELECT s.id AS id, s.name AS name, s.faculty_id AS faculty_id, f.title AS faculty,
                ROUND(AVG(us.\`${col}\`), 2) AS score, COUNT(*) AS votes
         FROM user_subjects us
         JOIN subjects s ON s.id = us.subject_id
         LEFT JOIN faculties f ON f.id = s.faculty_id
         WHERE us.\`${col}\` > 0
         GROUP BY us.subject_id
         HAVING COUNT(*) >= ?
         ORDER BY score DESC`,
        [min],
      );
      return rows;
    }

    // Ranking público agrupado por facultad: TOP y BOTTOM 10 cátedras por calidad docente.
    // Usado por la página /rankings/catedras-mejor-y-peor-2027 (linkable asset).
    @Get('meta/ranking')
    @ApiResponse({ status: 200, description: 'Rankings por facultad: TOP y BOTTOM 10 cátedras por avg quality (min 10 ratings)' })
    async getRanking() {
      return this.subjectService.getChairRankingByFaculty();
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('seed-correlatives')
    @HttpCode(200)
    @ApiResponse({ status: 200, description: 'Seed correlatives for engineering careers' })
    async seedCorrelatives() {
      let inserted = 0;
      let skipped = 0;
      for (const [subjectId, parentId] of CORRELATIVES_PAIRS) {
        const exists = await this.subjectParentRepo.findOne({
          where: { subject_id: subjectId, subject_parent_id: parentId },
        });
        if (exists) { skipped++; continue; }
        try {
          await this.subjectParentRepo.save(
            this.subjectParentRepo.create({ subject_id: subjectId, subject_parent_id: parentId }),
          );
          inserted++;
        } catch {
          skipped++;
        }
      }
      return { statusCode: 200, inserted, skipped, total: CORRELATIVES_PAIRS.length };
    }

    @UseGuards(JwtAuthGuard)
    @Get('cursando-count')
    @ApiResponse({ status: 200, description: '{ [subjectId]: count } of students currently in_progress per subject' })
    async getCursandoCount(@Query('ids') idsParam: string) {
      if (!idsParam) return {};
      const ids = idsParam
        .split(',')
        .map(s => parseInt(s.trim(), 10))
        .filter(n => Number.isInteger(n) && n > 0)
        .slice(0, 100);
      if (ids.length === 0) return {};
      return this.subjectService.getCursandoCount(ids);
    }

    @UseGuards(JwtAuthGuard)
    @Get('opinion-count')
    @ApiResponse({ status: 200, description: '{ [subjectId]: count } of opinions per subject' })
    async getOpinionCount(@Query('ids') idsParam: string) {
      if (!idsParam) return {};
      const ids = idsParam
        .split(',')
        .map(s => parseInt(s.trim(), 10))
        .filter(n => Number.isInteger(n) && n > 0)
        .slice(0, 100);
      if (ids.length === 0) return {};
      return this.subjectService.getOpinionCount(ids);
    }

    @UseGuards(JwtAuthGuard)
    @Get('stats-bulk')
    @ApiResponse({ status: 200, description: '{ [subjectId]: { count, avg_quality, avg_practical, avg_requirement, avg_cost } } — solo materias con ≥5 calificaciones reales' })
    async getStatsBulk(@Query('ids') idsParam: string) {
      if (!idsParam) return {};
      const ids = idsParam
        .split(',')
        .map(s => parseInt(s.trim(), 10))
        .filter(n => Number.isInteger(n) && n > 0)
        .slice(0, 100);
      if (ids.length === 0) return {};
      return this.subjectService.getStatsBulk(ids);
    }

    // Endpoint público para el planificador de carrera — sin autenticación.
    // Devuelve la misma estructura que /subject/career/:id pero accesible sin JWT.
    // Solo materias + correlativas + year_hint (subjectCategory.year); no incluye
    // datos de usuario (available, completed, userSubject) porque no hay sesión.
    @Get('career-public/:id')
    @ApiResponse({ status: 200, description: 'Subjects with prerequisites for the career planner (public, no auth required)' })
    async getByCareerPublic(@Param('id', ParseIntPipe) id: number) {
      return await this.subjectService.getAll(id);
    }

    @UseGuards(JwtAuthGuard)
    @Get('career/:id')
    @ApiResponse ({status: 500, description: 'Server Error'})
    // @ApiResponse({status: 200, description: 'Correct', type: SubjectResponseDto})
    async getByCareer(@Headers() header, @Param('id', ParseIntPipe) id: number) {
      const data : any = jwt.decode(header.authorization.replace('Bearer ', ''));
      return await this.subjectService.getAll(id);
    }
    
    @UseGuards(JwtAuthGuard)
    @Get(':id/stats')
    @ApiParam({name: 'id', required: true, description: 'Subject ID'})
    @ApiResponse({status: 200, description: 'Subject approval stats or null if fewer than 5 records'})
    async getStats(@Param('id', ParseIntPipe) id: number) {
      return await this.subjectService.getStats(id);
    }

    @UseGuards(JwtAuthGuard)
    @Get(':id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', type: SubjectResponseDto})
    async getById(@Param('id', ParseIntPipe) id: number) {
      return await this.subjectService.getById(id);
    }

    
    
    @UseGuards(JwtAuthGuard, AdminGuard)
    @Put('update/:id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 400, description: 'Incorrect Data'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Updated Registration', type: SubjectResponseDto})
    async update(@Param('id') id: number, @Body() req : any) {
      const updateBody: subjectUpdateBody = req;
      return await this.subjectService.editOne(+id, updateBody);
    }

    
    @UseGuards(JwtAuthGuard, AdminGuard)
    @Delete('delete/:id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Record Removed', type: SubjectResponseDto})
    async delete(@Param('id', ParseIntPipe) id: number) {
      return await this.subjectService.delete(id);
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('cleanup-data-2026-04-19')
    @HttpCode(200)
    async cleanupData() {
      const qr = this.subjectRepo.manager.connection.createQueryRunner();
      await qr.connect();
      await qr.startTransaction();

      const result = {
        case1: { updated: 0, skipped: 0 },
        case2: { updated: 0, skipped: 0 },
        case3: { updated: 0, skipped: 0 },
        case4: { updated: 0, skipped: 0 },
        total: 0,
        rolledBack: false,
      };

      try {
        // Case 1: null chairs → ["No especificado"]
        for (const id of CLEANUP_NULL_CHAIRS) {
          const r = await qr.query(
            `UPDATE subjects SET chairs = ? WHERE id = ? AND chairs IS NULL`,
            ['No especificado', id],
          );
          if ((r?.affectedRows ?? 0) > 0) result.case1.updated++;
          else result.case1.skipped++;
        }

        // Case 2: label normalization
        for (const entry of CLEANUP_LABELS) {
          const r = await qr.query(
            `UPDATE subjects SET label = ? WHERE id = ? AND label = ?`,
            [entry.newLabel, entry.id, entry.oldLabel],
          );
          if ((r?.affectedRows ?? 0) > 0) result.case2.updated++;
          else result.case2.skipped++;
        }

        // Case 3: chair deduplication
        for (const entry of CLEANUP_CHAIR_DUPES) {
          const newChairs = entry.deduped.join(',');
          const r = await qr.query(
            `UPDATE subjects SET chairs = ? WHERE id = ?`,
            [newChairs, entry.id],
          );
          if ((r?.affectedRows ?? 0) > 0) result.case3.updated++;
          else result.case3.skipped++;
        }

        // Case 4: move chair text to info
        for (const entry of CLEANUP_CHAIRS_TO_INFO) {
          const sub = await qr.query(`SELECT info, chairs FROM subjects WHERE id = ?`, [entry.id]);
          if (!sub || sub.length === 0) { result.case4.skipped++; continue; }
          const currentChairs = sub[0].chairs || '';
          if (!currentChairs.includes(entry.oldChair)) { result.case4.skipped++; continue; }
          const currentInfo = (sub[0].info || '').trim();
          const newInfo = currentInfo
            ? `${currentInfo} | Cursada: ${entry.oldChair}`
            : `Cursada: ${entry.oldChair}`;
          await qr.query(
            `UPDATE subjects SET info = ?, chairs = ? WHERE id = ?`,
            [newInfo, 'No especificado', entry.id],
          );
          result.case4.updated++;
        }

        result.total = result.case1.updated + result.case2.updated + result.case3.updated + result.case4.updated;
        await qr.commitTransaction();
        return result;
      } catch (e: any) {
        await qr.rollbackTransaction();
        return { ...result, total: 0, rolledBack: true, error: e?.message };
      } finally {
        await qr.release();
      }
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('load-agro-chairs')
    @HttpCode(200)
    async loadAgroChairs() {
      let updated = 0;
      let skipped = 0;
      for (const entry of AGRO_CHAIRS) {
        const sub = await this.subjectRepo.findOne({ where: { id: entry.id } });
        if (!sub) { skipped++; continue; }
        const current = (sub as any).chairs as string[] | null;
        const hasReal = current && current.some(
          (c: string) => c.toLowerCase() !== 'no especificado',
        );
        if (hasReal) { skipped++; continue; }
        (sub as any).chairs = entry.chairs;
        await this.subjectRepo.save(sub);
        updated++;
      }
      return { updated, skipped, total: AGRO_CHAIRS.length };
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('propagate-correlatives-sociales-2026-04-19')
    @HttpCode(200)
    async propagateCorrelativesSociales() {
      const qr = this.subjectRepo.manager.connection.createQueryRunner();
      await qr.connect();
      await qr.startTransaction();

      const result = {
        inserted: 0,
        skipped: 0,
        total: SOCIALES_CORRELATIVES.length,
        backup: [] as { subject_id: number; subject_parent_id: number }[],
        rolledBack: false,
      };

      try {
        for (const [subjectId, parentId] of SOCIALES_CORRELATIVES) {
          const exists = await qr.query(
            'SELECT id FROM subject_parents WHERE subject_id = ? AND subject_parent_id = ? LIMIT 1',
            [subjectId, parentId],
          );
          if (exists.length > 0) {
            result.skipped++;
            continue;
          }
          await qr.query(
            'INSERT INTO subject_parents (subject_id, subject_parent_id, created_at, updated_at) VALUES (?, ?, NOW(), NOW())',
            [subjectId, parentId],
          );
          result.backup.push({ subject_id: subjectId, subject_parent_id: parentId });
          result.inserted++;
        }

        await qr.commitTransaction();
        return result;
      } catch (e: any) {
        await qr.rollbackTransaction();
        return { ...result, inserted: 0, rolledBack: true, error: e?.message };
      } finally {
        await qr.release();
      }
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('fix-correlatives-cs-datos-148-2026-04-20')
    @HttpCode(200)
    async fixCorrelativesCsDatos148() {
      const qr = this.subjectRepo.manager.connection.createQueryRunner();
      await qr.connect();
      await qr.startTransaction();

      const result = {
        inserted: 0,
        skipped: 0,
        total: CS_DATOS_148_CORRELATIVES.length,
        backup: [] as { subject_id: number; subject_parent_id: number }[],
        rolledBack: false,
      };

      try {
        for (const [subjectId, parentId] of CS_DATOS_148_CORRELATIVES) {
          const exists = await qr.query(
            'SELECT id FROM subject_parents WHERE subject_id = ? AND subject_parent_id = ? LIMIT 1',
            [subjectId, parentId],
          );
          if (exists.length > 0) {
            result.skipped++;
            continue;
          }
          await qr.query(
            'INSERT INTO subject_parents (subject_id, subject_parent_id, created_at, updated_at) VALUES (?, ?, NOW(), NOW())',
            [subjectId, parentId],
          );
          result.backup.push({ subject_id: subjectId, subject_parent_id: parentId });
          result.inserted++;
        }

        await qr.commitTransaction();
        return result;
      } catch (e: any) {
        await qr.rollbackTransaction();
        return { ...result, inserted: 0, rolledBack: true, error: e?.message };
      } finally {
        await qr.release();
      }
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('fix-correlatives-cs-educacion-168-2026-04-20')
    @HttpCode(200)
    async fixCsEducacion168() {
      const qr = this.subjectRepo.manager.connection.createQueryRunner();
      await qr.connect();
      await qr.startTransaction();

      const result = {
        correlatives: { inserted: 0, skipped: 0, total: CS_EDUCACION_168_CORRELATIVES.length },
        nameFixes: { updated: 0, skipped: 0, total: CS_EDUCACION_168_NAME_FIXES.length },
        rolledBack: false,
      };

      try {
        for (const [subjectId, parentId] of CS_EDUCACION_168_CORRELATIVES) {
          const exists = await qr.query(
            'SELECT id FROM subject_parents WHERE subject_id = ? AND subject_parent_id = ? LIMIT 1',
            [subjectId, parentId],
          );
          if (exists.length > 0) {
            result.correlatives.skipped++;
            continue;
          }
          await qr.query(
            'INSERT INTO subject_parents (subject_id, subject_parent_id, created_at, updated_at) VALUES (?, ?, NOW(), NOW())',
            [subjectId, parentId],
          );
          result.correlatives.inserted++;
        }

        for (const fix of CS_EDUCACION_168_NAME_FIXES) {
          const r = await qr.query(
            'UPDATE subjects SET name = ? WHERE id = ? AND name = ?',
            [fix.newName, fix.id, fix.oldName],
          );
          if ((r?.affectedRows ?? 0) > 0) result.nameFixes.updated++;
          else result.nameFixes.skipped++;
        }

        await qr.commitTransaction();
        return result;
      } catch (e: any) {
        await qr.rollbackTransaction();
        return { ...result, rolledBack: true, error: e?.message };
      } finally {
        await qr.release();
      }
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('fix-correlatives-podologia-114-2026-04-20')
    @HttpCode(200)
    async fixPodologia114(@Body() body?: { dryRun?: boolean }) {
      const dryRun = body?.dryRun === true;
      const qr = this.subjectRepo.manager.connection.createQueryRunner();
      await qr.connect();
      if (!dryRun) await qr.startTransaction();

      const result = {
        dryRun,
        inserted: 0,
        skipped: 0,
        total: PODOLOGIA_114_CORRELATIVES.length,
        pairs: [] as { subject_id: number; subject_parent_id: number }[],
        rolledBack: false,
      };

      try {
        for (const [subjectId, parentId] of PODOLOGIA_114_CORRELATIVES) {
          const exists = await qr.query(
            'SELECT id FROM subject_parents WHERE subject_id = ? AND subject_parent_id = ? LIMIT 1',
            [subjectId, parentId],
          );
          if (exists.length > 0) {
            result.skipped++;
            continue;
          }
          if (!dryRun) {
            await qr.query(
              'INSERT INTO subject_parents (subject_id, subject_parent_id, created_at, updated_at) VALUES (?, ?, NOW(), NOW())',
              [subjectId, parentId],
            );
          }
          result.pairs.push({ subject_id: subjectId, subject_parent_id: parentId });
          result.inserted++;
        }

        if (!dryRun) await qr.commitTransaction();
        return result;
      } catch (e: any) {
        if (!dryRun) await qr.rollbackTransaction();
        return { ...result, inserted: 0, rolledBack: true, error: e?.message };
      } finally {
        await qr.release();
      }
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('fix-correlatives-letras-173-2026-04-20')
    @HttpCode(200)
    async fixLetras173(@Body() body?: { dryRun?: boolean }) {
      const dryRun = body?.dryRun === true;
      const qr = this.subjectRepo.manager.connection.createQueryRunner();
      await qr.connect();
      if (!dryRun) await qr.startTransaction();

      const result = {
        dryRun,
        inserted: 0,
        skipped: 0,
        total: LETRAS_173_CORRELATIVES.length,
        rolledBack: false,
      };

      try {
        for (const [subjectId, parentId] of LETRAS_173_CORRELATIVES) {
          const exists = await qr.query(
            'SELECT id FROM subject_parents WHERE subject_id = ? AND subject_parent_id = ? LIMIT 1',
            [subjectId, parentId],
          );
          if (exists.length > 0) {
            result.skipped++;
            continue;
          }
          if (!dryRun) {
            await qr.query(
              'INSERT INTO subject_parents (subject_id, subject_parent_id, created_at, updated_at) VALUES (?, ?, NOW(), NOW())',
              [subjectId, parentId],
            );
          }
          result.inserted++;
        }

        if (!dryRun) await qr.commitTransaction();
        return result;
      } catch (e: any) {
        if (!dryRun) await qr.rollbackTransaction();
        return { ...result, inserted: 0, rolledBack: true, error: e?.message };
      } finally {
        await qr.release();
      }
    }

    private async runCorrelativeInserts(
      pairs: [number, number][],
      dryRun: boolean,
    ) {
      const qr = this.subjectRepo.manager.connection.createQueryRunner();
      await qr.connect();
      if (!dryRun) await qr.startTransaction();
      const result = { dryRun, inserted: 0, skipped: 0, total: pairs.length, rolledBack: false };
      try {
        for (const [subjectId, parentId] of pairs) {
          const exists = await qr.query(
            'SELECT id FROM subject_parents WHERE subject_id = ? AND subject_parent_id = ? LIMIT 1',
            [subjectId, parentId],
          );
          if (exists.length > 0) { result.skipped++; continue; }
          if (!dryRun) {
            await qr.query(
              'INSERT INTO subject_parents (subject_id, subject_parent_id, created_at, updated_at) VALUES (?, ?, NOW(), NOW())',
              [subjectId, parentId],
            );
          }
          result.inserted++;
        }
        if (!dryRun) await qr.commitTransaction();
        return result;
      } catch (e: any) {
        if (!dryRun) await qr.rollbackTransaction();
        return { ...result, inserted: 0, rolledBack: true, error: (e as any)?.message };
      } finally {
        await qr.release();
      }
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('fix-correlatives-bibliotecologia-165-2026-04-20')
    @HttpCode(200)
    async fixBiblio165(@Body() body?: { dryRun?: boolean }) {
      return this.runCorrelativeInserts(BIBLIO_165_CORRELATIVES, body?.dryRun === true);
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('fix-correlatives-geografia-171-2026-04-20')
    @HttpCode(200)
    async fixGeo171(@Body() body?: { dryRun?: boolean }) {
      return this.runCorrelativeInserts(GEOGRAFIA_171_CORRELATIVES, body?.dryRun === true);
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('fix-correlatives-abogacia-81-2026-04-20')
    @HttpCode(200)
    async fixAbog81(@Body() body?: { dryRun?: boolean }) {
      return this.runCorrelativeInserts(ABOGACIA_81_CORRELATIVES, body?.dryRun === true);
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('fix-correlatives-yellows-batch-2026-04-20')
    @HttpCode(200)
    async fixYellowsBatch(@Body() body?: { dryRun?: boolean }) {
      const dryRun = body?.dryRun === true;
      const qr = this.subjectRepo.manager.connection.createQueryRunner();
      await qr.connect();
      if (!dryRun) await qr.startTransaction();

      const result: any = {
        dryRun,
        inserted_per_career: {} as Record<string, number>,
        total_inserted: 0,
        skipped: 0,
        rolledBack: false,
      };

      try {
        for (const batch of YELLOWS_BATCH) {
          let careerInserted = 0;
          for (const [subjectId, parentId] of batch.pairs) {
            const exists = await qr.query(
              'SELECT id FROM subject_parents WHERE subject_id = ? AND subject_parent_id = ? LIMIT 1',
              [subjectId, parentId],
            );
            if (exists.length > 0) { result.skipped++; continue; }
            if (!dryRun) {
              await qr.query(
                'INSERT INTO subject_parents (subject_id, subject_parent_id, created_at, updated_at) VALUES (?, ?, NOW(), NOW())',
                [subjectId, parentId],
              );
            }
            careerInserted++;
          }
          result.inserted_per_career[batch.careerLabel] = careerInserted;
          result.total_inserted += careerInserted;
        }

        if (!dryRun) await qr.commitTransaction();
        return result;
      } catch (e: any) {
        if (!dryRun) await qr.rollbackTransaction();
        return { ...result, total_inserted: 0, rolledBack: true, error: e?.message };
      } finally {
        await qr.release();
      }
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('cleanup-data-quality-2026-04-21')
    @HttpCode(200)
    async cleanupDataQuality(@Body() body?: { dryRun?: boolean }) {
      const dryRun = body?.dryRun === true;
      const qr = this.subjectRepo.manager.connection.createQueryRunner();
      await qr.connect();
      if (!dryRun) await qr.startTransaction();

      const result = {
        dryRun,
        correlativesDeleted: 0,
        correlativesSkipped: 0,
        labelsFixed: 0,
        typosFixed: 0,
        typosSkipped: 0,
        totalOperations: 0,
        backup: {
          deletedCorrelatives: [] as { subject_id: number; subject_parent_id: number }[],
          oldLabels: [] as { id: number; oldLabel: string }[],
          oldNames: [] as { id: number; oldName: string }[],
        },
        rolledBack: false,
      };

      try {
        for (const [subjectId, parentId] of CORRELATIVES_TO_DELETE) {
          const exists = await qr.query(
            'SELECT id FROM subject_parents WHERE subject_id = ? AND subject_parent_id = ? LIMIT 1',
            [subjectId, parentId],
          );
          if (exists.length === 0) { result.correlativesSkipped++; continue; }
          result.backup.deletedCorrelatives.push({ subject_id: subjectId, subject_parent_id: parentId });
          if (!dryRun) {
            await qr.query(
              'DELETE FROM subject_parents WHERE subject_id = ? AND subject_parent_id = ?',
              [subjectId, parentId],
            );
          }
          result.correlativesDeleted++;
        }

        for (const fix of LABEL_FIXES) {
          const r = dryRun
            ? await qr.query('SELECT id FROM subjects WHERE id = ? AND label = ?', [fix.id, fix.oldLabel])
            : await qr.query('UPDATE subjects SET label = ? WHERE id = ? AND label = ?', [fix.newLabel, fix.id, fix.oldLabel]);
          const matched = dryRun ? (r?.length > 0 ? 1 : 0) : (r?.affectedRows ?? 0);
          if (matched > 0) {
            result.backup.oldLabels.push({ id: fix.id, oldLabel: fix.oldLabel });
            result.labelsFixed++;
          }
        }

        for (const fix of TYPO_FIXES) {
          const r = dryRun
            ? await qr.query('SELECT id FROM subjects WHERE id = ? AND name = ?', [fix.id, fix.oldName])
            : await qr.query('UPDATE subjects SET name = ? WHERE id = ? AND name = ?', [fix.newName, fix.id, fix.oldName]);
          const matched = dryRun ? (r?.length > 0 ? 1 : 0) : (r?.affectedRows ?? 0);
          if (matched > 0) {
            result.backup.oldNames.push({ id: fix.id, oldName: fix.oldName });
            result.typosFixed++;
          } else {
            result.typosSkipped++;
          }
        }

        result.totalOperations = result.correlativesDeleted + result.labelsFixed + result.typosFixed;

        if (!dryRun) await qr.commitTransaction();
        return result;
      } catch (e: any) {
        if (!dryRun) await qr.rollbackTransaction();
        return { ...result, totalOperations: 0, rolledBack: true, error: e?.message };
      } finally {
        await qr.release();
      }
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('load-ing-credits-2026-04-22')
    @HttpCode(200)
    async loadIngCredits(@Body() body?: { dryRun?: boolean }) {
      const dryRun = body?.dryRun === true;
      const qr = this.subjectRepo.manager.connection.createQueryRunner();
      await qr.connect();
      if (!dryRun) await qr.startTransaction();

      const result = { dryRun, updated: 0, skipped: 0, total: ING_CREDITS.length, rolledBack: false };

      try {
        for (const { subject_id, credits } of ING_CREDITS) {
          const current: any[] = await qr.query('SELECT points FROM subjects WHERE id = ?', [subject_id]);
          if (current.length > 0 && current[0].points === credits) {
            result.skipped++;
            continue;
          }
          if (!dryRun) {
            await qr.query('UPDATE subjects SET points = ? WHERE id = ?', [credits, subject_id]);
          }
          result.updated++;
        }
        if (!dryRun) await qr.commitTransaction();
        return result;
      } catch (e: any) {
        if (!dryRun) await qr.rollbackTransaction();
        return { ...result, updated: 0, rolledBack: true, error: e?.message };
      } finally {
        await qr.release();
      }
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post('load-ing-count-requirements-2026-04-22')
    @HttpCode(200)
    async loadIngCountRequirements(@Body() body?: { dryRun?: boolean }) {
      const dryRun = body?.dryRun === true;
      const qr = this.subjectRepo.manager.connection.createQueryRunner();
      await qr.connect();
      if (!dryRun) await qr.startTransaction();

      const result = { dryRun, created: 0, skipped: 0, total: ING_COUNT_REQUIREMENTS.length, rolledBack: false };

      try {
        for (const { subject_id, threshold, description } of ING_COUNT_REQUIREMENTS) {
          const exists = await qr.query(
            "SELECT id FROM subject_count_requirements WHERE subject_id = ? AND type = 'min_credits' LIMIT 1",
            [subject_id],
          );
          if (exists.length > 0) { result.skipped++; continue; }
          if (!dryRun) {
            await qr.query(
              `INSERT INTO subject_count_requirements (subject_id, type, quantity, scope, description, created_at)
               VALUES (?, 'min_credits', ?, 'career', ?, NOW())`,
              [subject_id, threshold, description],
            );
          }
          result.created++;
        }
        if (!dryRun) await qr.commitTransaction();
        return result;
      } catch (e: any) {
        if (!dryRun) await qr.rollbackTransaction();
        return { ...result, created: 0, rolledBack: true, error: e?.message };
      } finally {
        await qr.release();
      }
    }

}
