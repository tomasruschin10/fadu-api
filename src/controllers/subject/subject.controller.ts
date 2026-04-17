import {Body, Controller, Get, HttpCode, HttpException, HttpStatus, Inject, Post, Request, Response, Res, UseGuards, Put, Param, ParseIntPipe, Delete, Headers, UsePipes, ValidationPipe} from '@nestjs/common';

import { SubjectService } from './subject.service';
import { ApiTags, ApiParam, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BodySubjects, subjectBody, subjectUpdateBody } from './interfaces/subject.interfaces';
import * as jwt from 'jsonwebtoken';
import { CreateSubjectsPayloadDto, SubjectResponseDto } from './dto/SubjectDto.dto';
import { Repository } from 'typeorm';
import { SubjectParent } from 'src/models/subjectParent.entity';

@ApiTags('Subject')
@Controller('subject')
export class SubjectController {

    constructor(
      private subjectService: SubjectService,
      @Inject('SUBJECT_PARENT_REPOSITORY')
      private readonly subjectParentRepo: Repository<SubjectParent>,
    ) {}

    
    @UseGuards(JwtAuthGuard)
    @Post('create')
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 400, description: 'Incorrect Data'})
    @ApiResponse({status: 200, description: 'Correct Registration', type: SubjectResponseDto})
    async create(@Body() req : any) {
      const createBody: subjectBody = req;
      return await this.subjectService.create(createBody);
    }

    @UseGuards(JwtAuthGuard)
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

    @UseGuards(JwtAuthGuard)
    @Post('seed-correlatives')
    @HttpCode(200)
    @ApiResponse({ status: 200, description: 'Seed correlatives for engineering careers' })
    async seedCorrelatives() {
      const pairs: [number, number][] = [];
      const sqlPath = require('path').join(__dirname, 'correlatives-seed.sql');
      const sql = require('fs').readFileSync(sqlPath, 'utf-8') as string;
      const re = /VALUES\s*\((\d+),\s*(\d+)\)/g;
      let m: RegExpExecArray | null;
      while ((m = re.exec(sql))) {
        pairs.push([Number(m[1]), Number(m[2])]);
      }
      let inserted = 0;
      let skipped = 0;
      for (const [subjectId, parentId] of pairs) {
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
      return { statusCode: 200, inserted, skipped, total: pairs.length };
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
    @Get(':id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', type: SubjectResponseDto})
    async getById(@Param('id', ParseIntPipe) id: number) {
      return await this.subjectService.getById(id);
    }

    
    
    @UseGuards(JwtAuthGuard)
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

    
    @UseGuards(JwtAuthGuard)
    @Delete('delete/:id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Record Removed', type: SubjectResponseDto})
    async delete(@Param('id', ParseIntPipe) id: number) {
      return await this.subjectService.delete(id);
    }


}
