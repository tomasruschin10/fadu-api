import { Body, Controller, Get, HttpException, HttpStatus, Logger, Post, Request, Response, Res, UseGuards, Put, Param, ParseIntPipe, Delete, UseInterceptors, UploadedFile, BadRequestException, ForbiddenException, Headers, Query, Req } from '@nestjs/common';

import { OpinionService } from './opinion.service';
import { ApiTags, ApiParam, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard';
import { opinionBody, OpinionQueryParams } from './interfaces/opinion.interfaces';
import { OpinionDto, opinionCreateDto, opinionUpdateDto } from './dto/OpinionDto.dto';
import * as jwt from 'jsonwebtoken';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Opinion } from 'src/models/opinion.entity';
import { publicOpinion } from 'src/common/privacy';

@ApiTags('Opinion')
@Controller('opinion')
export class OpinionController {

  private readonly logger = new Logger(OpinionController.name);

  constructor(
    private opinionService: OpinionService,
    @InjectRepository(Opinion) private readonly opinionRepo: Repository<Opinion>,
  ) { }


  @UseGuards(JwtAuthGuard)
  @Post('create')
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 400, description: 'Incorrect Data' })
  @ApiResponse({ status: 200, description: 'Correct Registration', type: OpinionDto })
  async create(@Body() req: opinionCreateDto, @Headers() header) {
    let studentId: number | undefined;
    try {
      const data: any = jwt.decode(header.authorization.replace('Bearer ', ''));
      studentId = data?.userData?.id;
      const createBody: opinionBody = req;
      return await this.opinionService.create(createBody, studentId);
    } catch (error) {
      this.logger.error(
        `[create] failed for student_id=${studentId ?? 'unknown'} subject_id=${req?.subject_id ?? 'unknown'}: ${error?.message || 'unknown error'}`,
        error?.stack,
        { title: req?.title, subject_id: req?.subject_id, professor: req?.professor },
      );
      throw error;
    }
  }


  @UseGuards(JwtAuthGuard)
  @Get('reports')
  @ApiResponse({ status: 200, description: 'Opiniones reportadas agrupadas' })
  async listReports() {
    return await this.opinionService.listReports();
  }

  @UseGuards(JwtAuthGuard)
  @Delete('reports/:opinionId')
  @ApiParam({ name: 'opinionId', required: true })
  @ApiResponse({ status: 200, description: 'Reports descartados' })
  async dismissReports(@Param('opinionId', ParseIntPipe) opinionId: number) {
    return await this.opinionService.dismissReports(opinionId);
  }


  @UseGuards(JwtAuthGuard)
  @Get('all/')
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 200, description: 'Correct', type: OpinionDto })
  async getAll(
    @Req() req,
    @Query() query: {
     tags: any, student_id: number, subject_id: number,
     limit: number, offset: number, search: string, career_id: number | null,
     professor?: string, startDate?: string, endDate?: string,
  }) {
    const faculty_id = req['facultyId'];
    const userId = req?.user?.userId || null;
    return await this.opinionService.getAll(query, +faculty_id || null, userId);
  }

  @Get('all/web')
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 200, description: 'Correct', type: OpinionDto })
  async getAllForWeb(@Query() query: OpinionQueryParams) {
    return await this.opinionService.getAllForWeb(query);
  }

  /**
   * Public sitemap feed: ids + subject slug data for every opinion long enough
   * to be worth indexing as its own page. No auth, no PII.
   */
  @Get('sitemap/public')
  @ApiResponse({ status: 200, description: 'Correct' })
  async getSitemapPublic(
    @Query('min_length') minLength?: string,
  ) {
    const min = Math.max(0, Math.min(2000, parseInt(minLength ?? '200', 10) || 0));
    return await this.opinionService.getSitemapPublic(min);
  }
  @UseGuards(JwtAuthGuard)
  @Get('all/export')
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 200, description: 'Correct', type: OpinionDto })
  async getAllForExport(
    @Req() req,
    @Query() query: {
     tags: any, student_id: number, subject_id: number,
     limit: number, offset: number, search: string, career_id: number | null,
     startDate?: string, endDate?: string,
  }) {
    const faculty_id = req['facultyId'];
    return await this.opinionService.getAllForExport(query, +faculty_id || null);
  }


  @UseGuards(JwtAuthGuard)
  @Get(':id')
  @ApiParam({ name: 'id', required: true, description: 'Record Identifier' })
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 404, description: 'Record not found' })
  @ApiResponse({ status: 200, description: 'Correct', type: OpinionDto })
  async getById(@Param('id', ParseIntPipe) id: number) {
    return await this.opinionService.getById(id);
  }
  
  @Get(':id/web')
  @ApiParam({ name: 'id', required: true, description: 'Record Identifier' })
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 404, description: 'Record not found' })
  @ApiResponse({ status: 200, description: 'Correct', type: OpinionDto })
  async getByIdWeb(@Param('id', ParseIntPipe) id: number) {
    return publicOpinion(await this.opinionService.getById(id));
  }


  @UseGuards(JwtAuthGuard)
  @Put('update/:id')
  @ApiParam({ name: 'id', required: true, description: 'Record Identifier' })
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 400, description: 'Incorrect Data' })
  @ApiResponse({ status: 404, description: 'Record not found' })
  @ApiResponse({ status: 200, description: 'Updated Registration', type: OpinionDto })
  async update(@Param('id', ParseIntPipe) id: number, @Body() req: opinionUpdateDto, @Req() request) {
    const opinion = await this.opinionService.getById(id);
    if (!opinion || opinion.student_id !== request.user.userId) {
      throw new ForbiddenException('Solo podés editar tus propias opiniones');
    }
    const updateBody: opinionBody = req;
    return await this.opinionService.update(id, updateBody);
  }


  @UseGuards(JwtAuthGuard)
  @Delete('delete/:id')
  @ApiParam({ name: 'id', required: true, description: 'Record Identifier' })
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 404, description: 'Record not found' })
  @ApiResponse({ status: 200, description: 'Record Removed', type: OpinionDto })
  async delete(@Param('id', ParseIntPipe) id: number, @Req() request) {
    const opinion = await this.opinionService.getById(id);
    if (!opinion || opinion.student_id !== request.user.userId) {
      throw new ForbiddenException('Solo podés eliminar tus propias opiniones');
    }
    return await this.opinionService.delete(id);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Post('restore-5703')
  @ApiResponse({ status: 200, description: 'Restore deleted opinion 5703' })
  async restoreOpinion5703() {
    const qr = this.opinionRepo.manager.connection.createQueryRunner();
    await qr.connect();
    try {
      const exists = await qr.query('SELECT id FROM opinions WHERE id = 5703');
      if (exists.length > 0) return { message: 'Opinion 5703 already exists', skipped: true };
      await qr.query(
        `INSERT INTO opinions (id, anonymous, title, description, currentSchoolYear, student_id, subject_id, professor, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          5703,
          0,
          'Haz con Valansi sí:',
          '- Ya sabes el manejo de la cámara: esta cátedra se enfoca fundamentalmente en entrenar el ojo al momento de realizar la fotografía y no en lo técnico (lo técnico se puede aprender en cualquier lado, el ojo no). Tal vez se nombrará por encima los elementos como el diagrama, iso y velocidad, pero nada más.\n- Buscas una cursada ligera: los profesores son cero exigentes, las correcciones se corrigen grupalmente en las preentragas; lo más interesante ya que hay errores que a veces uno comete que también comete el otro y sirve en ponerse en común.\n- Facilidad al aprobar: al no haber parciales, es muy fácil aprobar, obvio siguiendo siempre las correcciones y las reglas generales en la fotografía.\n- Aprender se vuelve dinamico: como bien dije, el aprendizaje se interioriza muy rápido y al finalizar la cursada casi ni notas todo lo que aprendiste.\n\nEn conclusión, elijan Valansi si quieren equilibrar con otras cátedras exigentes, acá se aprende también pero el gusto de la imagen, del ojo y el encuadre.',
          '2025',
          14513,
          721,
          'Valansi',
          '2026-04-18 05:40:22',
          '2026-04-18 05:40:22',
        ],
      );
      const restored = await qr.query('SELECT id, title, student_id, subject_id, created_at FROM opinions WHERE id = 5703');
      return { message: 'Opinion 5703 restored', data: restored[0] };
    } finally {
      await qr.release();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/useful')
  @ApiParam({ name: 'id', required: true, description: 'Opinion id' })
  @ApiResponse({ status: 200, description: 'Toggle useful' })
  async toggleUseful(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: any,
  ) {
    const userId = req.user.userId;
    return await this.opinionService.toggleUseful(id, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/report')
  @ApiParam({ name: 'id', required: true, description: 'Opinion id' })
  @ApiResponse({ status: 201, description: 'Report registered' })
  @ApiResponse({ status: 400, description: 'Invalid reason' })
  @ApiResponse({ status: 404, description: 'Opinion not found' })
  async report(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { reason: string },
    @Req() req: any,
  ) {
    const userId = req.user.userId;
    return await this.opinionService.report(id, userId, body?.reason);
  }

}
