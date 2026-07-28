import {Body, Controller, Get, HttpException, HttpStatus, Post, Request, Response, Res, UseGuards, Put, Param, ParseIntPipe, Delete, UseInterceptors, UploadedFile, BadRequestException, Patch, Req} from '@nestjs/common';

import { ResourceService } from './resource.service';
import { ApiTags, ApiParam, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { resourceBody } from './interfaces/resource.interfaces';
import { resourceDto, resourceCreateDto, resourceUpdateDto } from './dto/ResourceDto.dto';
import { FirestorageService } from '../firestorage/firestorage.service';
import { FileInterceptor } from '@nestjs/platform-express';

@ApiTags('Resource')
@Controller('resource')
export class ResourceController {
  
    constructor(private resourceService: ResourceService, private firestorageService: FirestorageService) {}

    
    @UseGuards(JwtAuthGuard)
    @Post('create')
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 400, description: 'Incorrect Data'})
    @ApiResponse({status: 200, description: 'Correct Registration', type: resourceDto})
    @UseInterceptors(FileInterceptor('image'))
    async create(@Body() req : resourceCreateDto, @UploadedFile() file: Express.Multer.File) {
      const createBody: resourceBody = req;
      let fileUploaded = await this.uploadFile(file)
      return await this.resourceService.create(createBody, fileUploaded);
    }


    @Get('all/first')
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 200, description: 'Correct', type: resourceDto})
    async getFirstByCareer() {
      return await this.resourceService.getFirstByCareer();
    }

    // @UseGuards(JwtAuthGuard)
    @Get('all')
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 200, description: 'Correct', type: resourceDto})
    async getAll() {
      return await this.resourceService.getAll();
    }

    @Get('all/active')
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 200, description: 'Correct', type: resourceDto})
    async getAllActive() {
      return await this.resourceService.getAllActive();
    }
    // @UseGuards(JwtAuthGuard)
    @Get(':id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', type: resourceDto})
    async getById(@Param('id', ParseIntPipe) id: number) {
      return await this.resourceService.getById(id);
    }

    
    @UseGuards(JwtAuthGuard)
    @Patch(':id/change-approved-status')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct',  type: resourceDto})
    async changeApprovedStatus(@Param('id', ParseIntPipe) id: number) {
      return await this.resourceService.updateOfferApprovedStatus(id);
    }

    @UseGuards(JwtAuthGuard)
    @Put('update/:id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 400, description: 'Incorrect Data'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Updated Registration', type: resourceDto})
    @UseInterceptors(FileInterceptor('image'))
    async update(@Param('id', ParseIntPipe) id: number, @Body() req : resourceUpdateDto, @UploadedFile() file: Express.Multer.File) {
      const updateBody: resourceBody = req;
      let fileUploaded = file ? await this.uploadFile(file) : null
      return await this.resourceService.update(id, updateBody, fileUploaded);
    }

    
    @UseGuards(JwtAuthGuard)
    @Delete('delete/:id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Record Removed', type: resourceDto})
    async delete(@Param('id', ParseIntPipe) id: number) {
      return await this.resourceService.delete(id);
    }

    @UseGuards(JwtAuthGuard)
    @Get('reports')
    @ApiResponse({ status: 200, description: 'Aggregated resource reports' })
    async listReports() {
      return await this.resourceService.listReports();
    }

    @UseGuards(JwtAuthGuard)
    @Delete('reports/:resourceId')
    @ApiParam({ name: 'resourceId', required: true })
    @ApiResponse({ status: 200, description: 'Reports dismissed' })
    async dismissReports(@Param('resourceId', ParseIntPipe) resourceId: number) {
      return await this.resourceService.dismissReports(resourceId);
    }

    @UseGuards(JwtAuthGuard)
    @Post(':id/report')
    @ApiParam({ name: 'id', required: true, description: 'Resource id' })
    @ApiResponse({ status: 201, description: 'Report registered' })
    @ApiResponse({ status: 400, description: 'Invalid reason' })
    @ApiResponse({ status: 404, description: 'Resource not found' })
    async report(
      @Param('id', ParseIntPipe) id: number,
      @Body() body: { reason: string },
      @Req() req: any,
    ) {
      const userId = req.user.userId;
      return await this.resourceService.report(id, userId, body?.reason);
    }

    async uploadFile(file) {
      if(file){
        let tm = Date.now();
        return await this.firestorageService.uploadFile('resources', file, tm);
      }else{
        throw new BadRequestException(['File is required'])
      }
    }

}
