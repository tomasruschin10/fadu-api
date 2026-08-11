import {Body, Controller, Get, HttpException, HttpStatus, Post, Request, Response, Res, UseGuards, Put, Param, ParseIntPipe, Delete, UseInterceptors, UploadedFile, BadRequestException, Headers, Query, Req} from '@nestjs/common';

import { CareerService } from './career.service';
import { ApiTags, ApiParam, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { careerBody, PayloadCareer, PayloadCareerUpdate } from './interfaces/career.interfaces';
import { careerDto, careerCreateDto, careerUpdateDto } from './dto/CareerDto.dto';
import { FirestorageService } from '../firestorage/firestorage.service';
import { FileInterceptor } from '@nestjs/platform-express';
import * as jwt from 'jsonwebtoken';
@ApiTags('Career')
@Controller('career')
export class CareerController {
  
    constructor(private careerService: CareerService, private firestorageService: FirestorageService) {}

    
    @UseGuards(JwtAuthGuard)
    @Post('create')
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 400, description: 'Incorrect Data'})
    @ApiResponse({status: 200, description: 'Correct Registration', type: careerDto})
    @UseInterceptors(FileInterceptor('image'))
    async create(@Body() body : PayloadCareer, @UploadedFile() file: Express.Multer.File) {
      const fileUploaded = await this.uploadFile(file)
      if(!fileUploaded) throw new BadRequestException(['Image file is required'])
      return await this.careerService.create(body, fileUploaded);
    }

    
    @UseGuards(JwtAuthGuard)
    @Get('all')
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 200, description: 'Correct', type: careerDto})
    async getAll(@Query('faculty_id') faculty_id: string, @Headers() header, @Response() res, @Req() req) {
      try {
        // Si faculty_id viene como string, convertir a número, si no, null
        const facultyIdNum = faculty_id ? Number(faculty_id) : null;
        const careers = await this.careerService.getAll(facultyIdNum);
        return res.json(careers);
      } catch (error) {
        console.log("ERROR: ", error)
        return res.status(401).json({message: "rol no encontrado"});
      }
    }

    @Get('all/web')
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 200, description: 'Correct', type: careerDto})
    async getAllForWeb(@Res() res, @Req() req) {

      try {
        const faculty_id = req['facultyId'];
        const careers = await this.careerService.getAll(faculty_id || null);
        return res.json(careers);

      } catch (error) {
        console.log("ERROR: ", error)
        return res.status(401).json({message: "rol no encontrado"});
      }
    }

    
    // Endpoint público para el selector del planificador de carrera.
    // Devuelve solo las carreras con ≥5 materias con correlativas cargadas.
    // Si una carrera no aparece aquí, no tiene datos suficientes para planificar.
    @Get('with-correlatives')
    @ApiResponse({ status: 200, description: 'Careers with enough prerequisite data for the planner (public, no auth required)' })
    async getWithCorrelatives() {
      return this.careerService.getWithCorrelatives();
    }

    // @UseGuards(JwtAuthGuard)
    @Get(':id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', type: careerDto})
    async getById(@Param('id', ParseIntPipe) id: number) {
      return await this.careerService.getById(id);
    }

    
    @UseGuards(JwtAuthGuard)
    @Put('update/:id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 400, description: 'Incorrect Data'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Updated Registration', type: careerDto})
    @UseInterceptors(FileInterceptor('image'))
    async update(@Param('id', ParseIntPipe) id: number, @Body() body : PayloadCareerUpdate, @UploadedFile() file: Express.Multer.File) {
      const fileUploaded = file ? await this.uploadFile(file) : null
      return await this.careerService.update(id, body, fileUploaded);
    }

    
    @UseGuards(JwtAuthGuard)
    @Delete('delete/:id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Record Removed', type: careerDto})
    async delete(@Param('id', ParseIntPipe) id: number) {
      return await this.careerService.delete(id);
    }

    async uploadFile(file) {
      if(file){
        let tm = Date.now();
        return await this.firestorageService.uploadFile('careers', file, tm);
      }else{
        return null;
      }
    }

}
