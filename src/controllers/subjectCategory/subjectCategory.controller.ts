import { Body, Controller, Get, HttpCode, HttpException, HttpStatus, Inject, Post, Request, Response, Res, UseGuards, Put, Param, ParseIntPipe, Delete, Headers } from '@nestjs/common';

import { SubjectCategoryService } from './subjectCategory.service';
import { ApiTags, ApiParam, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PayloadSubjectCategory, PayloadUpdateSubjectCategory, subjectCategoryBody } from './interfaces/subjectCategory.interfaces';
import { CreateSubjectCategoryDto, subjectCategoryDto, } from './dto/SubjectCategoryDto.dto';
import * as jwt from 'jsonwebtoken';
import { Repository } from 'typeorm';
import { SubjectCategory } from 'src/models/subjectCategory.entity';
import { CASING_NORMALIZATION } from '../subject/casing-normalization-data';
import { CASING_UPPERCASE } from '../subject/casing-uppercase-data';

@ApiTags('SubjectCategory')
@Controller('subject-category')
export class SubjectCategoryController {

  constructor(
    private subjectCategoryService: SubjectCategoryService,
    @Inject('SUBJECT_CATEGORY_REPOSITORY')
    private readonly repo: Repository<SubjectCategory>,
  ) { }


  @UseGuards(JwtAuthGuard)
  @Post('create')
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 400, description: 'Incorrect Data' })
  @ApiResponse({ status: 200, description: 'Correct Registration', type: subjectCategoryDto })
  async create(@Body() body: CreateSubjectCategoryDto) {
    return await this.subjectCategoryService.create(body);
  }


  @UseGuards(JwtAuthGuard)
  @Get('all/:id?')
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 200, description: 'Correct', type: subjectCategoryDto })
  async getAll(@Param('id') id: number, @Headers() header) {
    const authHeader = header.authorization || header.Authorization || '';
    const token = authHeader ? authHeader.replace(/Bearer\s+/i, '') : null;
    const data: any = token ? jwt.decode(token) : { userData: {} };
    return await this.subjectCategoryService.getAll(data, id);
  }


  // @UseGuards(JwtAuthGuard)
  @Get(':id')
  @ApiParam({ name: 'id', required: true, description: 'Record Identifier' })
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 404, description: 'Record not found' })
  @ApiResponse({ status: 200, description: 'Correct', type: subjectCategoryDto })
  async getById(@Param('id', ParseIntPipe) id: number) {
    return await this.subjectCategoryService.getById(id);
  }


  @UseGuards(JwtAuthGuard)
  @Put('update/:id')
  @ApiParam({ name: 'id', required: true, description: 'Record Identifier' })
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 400, description: 'Incorrect Data' })
  @ApiResponse({ status: 404, description: 'Record not found' })
  @ApiResponse({ status: 200, description: 'Updated Registration', type: subjectCategoryDto })
  async update(@Param('id', ParseIntPipe) id: number, @Body() body: PayloadUpdateSubjectCategory) {
    return await this.subjectCategoryService.update(id, body);
  }


  @UseGuards(JwtAuthGuard)
  @Delete('delete/:id')
  @ApiParam({ name: 'id', required: true, description: 'Record Identifier' })
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 404, description: 'Record not found' })
  @ApiResponse({ status: 200, description: 'Record Removed', type: subjectCategoryDto })
  async delete(@Param('id', ParseIntPipe) id: number) {
    return await this.subjectCategoryService.delete(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('normalize-casing')
  @HttpCode(200)
  @ApiResponse({ status: 200, description: 'Normalize category name casing' })
  async normalizeCasing() {
    const queryRunner = this.repo.manager.connection.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    let updated = 0;
    let skipped = 0;
    let failed = 0;
    const errors: string[] = [];

    try {
      for (const entry of CASING_NORMALIZATION) {
        try {
          const result = await queryRunner.query(
            `UPDATE subject_categories SET name = ? WHERE id = ? AND name = ?`,
            [entry.newName, entry.id, entry.oldName],
          );
          const affected = result?.affectedRows ?? result?.affected ?? 0;
          if (affected > 0) updated++;
          else skipped++;
        } catch (e: any) {
          failed++;
          errors.push(`id=${entry.id}: ${e?.message}`);
        }
      }

      if (failed > 0) {
        await queryRunner.rollbackTransaction();
        return { statusCode: 200, updated: 0, skipped: 0, failed, total: CASING_NORMALIZATION.length, rolledBack: true, errors };
      }

      await queryRunner.commitTransaction();
      return { statusCode: 200, updated, skipped, failed: 0, total: CASING_NORMALIZATION.length, rolledBack: false, errors: [] };
    } catch (e: any) {
      await queryRunner.rollbackTransaction();
      return { statusCode: 500, message: e?.message, rolledBack: true };
    } finally {
      await queryRunner.release();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post('revert-casing')
  @HttpCode(200)
  @ApiResponse({ status: 200, description: 'Revert casing normalization using backup' })
  async revertCasing() {
    const queryRunner = this.repo.manager.connection.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    let updated = 0;
    let skipped = 0;
    let failed = 0;
    const errors: string[] = [];

    try {
      for (const entry of CASING_NORMALIZATION) {
        try {
          const result = await queryRunner.query(
            `UPDATE subject_categories SET name = ? WHERE id = ? AND name = ?`,
            [entry.oldName, entry.id, entry.newName],
          );
          const affected = result?.affectedRows ?? result?.affected ?? 0;
          if (affected > 0) updated++;
          else skipped++;
        } catch (e: any) {
          failed++;
          errors.push(`id=${entry.id}: ${e?.message}`);
        }
      }

      if (failed > 0) {
        await queryRunner.rollbackTransaction();
        return { statusCode: 200, updated: 0, skipped: 0, failed, total: CASING_NORMALIZATION.length, rolledBack: true, errors };
      }

      await queryRunner.commitTransaction();
      return { statusCode: 200, updated, skipped, failed: 0, total: CASING_NORMALIZATION.length, rolledBack: false, errors: [] };
    } catch (e: any) {
      await queryRunner.rollbackTransaction();
      return { statusCode: 500, message: e?.message, rolledBack: true };
    } finally {
      await queryRunner.release();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post('uppercase-casing')
  @HttpCode(200)
  @ApiResponse({ status: 200, description: 'Convert mixed-case categories to UPPERCASE' })
  async uppercaseCasing() {
    const queryRunner = this.repo.manager.connection.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    let updated = 0;
    let skipped = 0;
    let failed = 0;
    const errors: string[] = [];

    try {
      for (const entry of CASING_UPPERCASE) {
        try {
          const result = await queryRunner.query(
            `UPDATE subject_categories SET name = ? WHERE id = ? AND name = ?`,
            [entry.newName, entry.id, entry.oldName],
          );
          const affected = result?.affectedRows ?? result?.affected ?? 0;
          if (affected > 0) updated++;
          else skipped++;
        } catch (e: any) {
          failed++;
          errors.push(`id=${entry.id}: ${e?.message}`);
        }
      }

      if (failed > 0) {
        await queryRunner.rollbackTransaction();
        return { statusCode: 200, updated: 0, skipped: 0, failed, total: CASING_UPPERCASE.length, rolledBack: true, errors };
      }

      await queryRunner.commitTransaction();
      return { statusCode: 200, updated, skipped, failed: 0, total: CASING_UPPERCASE.length, rolledBack: false, errors: [] };
    } catch (e: any) {
      await queryRunner.rollbackTransaction();
      return { statusCode: 500, message: e?.message, rolledBack: true };
    } finally {
      await queryRunner.release();
    }
  }
}