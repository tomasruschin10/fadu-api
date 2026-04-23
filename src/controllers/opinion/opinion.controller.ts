import { Body, Controller, Get, HttpException, HttpStatus, Post, Request, Response, Res, UseGuards, Put, Param, ParseIntPipe, Delete, UseInterceptors, UploadedFile, BadRequestException, ForbiddenException, Headers, Query, Req } from '@nestjs/common';

import { OpinionService } from './opinion.service';
import { ApiTags, ApiParam, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { opinionBody, OpinionQueryParams } from './interfaces/opinion.interfaces';
import { OpinionDto, opinionCreateDto, opinionUpdateDto } from './dto/OpinionDto.dto';
import * as jwt from 'jsonwebtoken';

@ApiTags('Opinion')
@Controller('opinion')
export class OpinionController {

  constructor(private opinionService: OpinionService) { }


  @UseGuards(JwtAuthGuard)
  @Post('create')
  @ApiResponse({ status: 500, description: 'Server Error' })
  @ApiResponse({ status: 400, description: 'Incorrect Data' })
  @ApiResponse({ status: 200, description: 'Correct Registration', type: OpinionDto })
  async create(@Body() req: opinionCreateDto, @Headers() header) {
    const data: any = jwt.decode(header.authorization.replace('Bearer ', ''));
    const createBody: opinionBody = req;
    return await this.opinionService.create(createBody, data.userData.id);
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
     startDate?: string, endDate?: string,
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
    return await this.opinionService.getById(id);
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
