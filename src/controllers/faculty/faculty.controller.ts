import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, UseInterceptors, UploadedFile } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { FacultyService } from './faculty.service';
import { FacultyResponseDto } from './dto/faculty-response.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PayloadFaculty, PayloadUpdateFaculty } from './interfaces/faculty.interface';
import { FirestorageService } from '../firestorage/firestorage.service';
import { FileInterceptor } from '@nestjs/platform-express';


@ApiTags('Faculties')
@Controller('faculties')
// @UseGuards(JwtAuthGuard)
export class FacultyController {
  constructor(
    private readonly facultyService: FacultyService,
    private readonly firestorageService: FirestorageService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all faculties' })
  @ApiResponse({ status: 200, description: 'Return all faculties.', type: [FacultyResponseDto] })
  async findAll(): Promise<FacultyResponseDto[]> {
    return this.facultyService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a faculty by id' })
  @ApiResponse({ status: 200, description: 'Return the faculty.', type: FacultyResponseDto })
  async findOne(@Param('id') id: number): Promise<FacultyResponseDto> {
    return this.facultyService.findOne(id);
  }

  @Post('create')
  @ApiOperation({ summary: 'Create a new faculty' })
  @ApiResponse({ status: 201, description: 'The faculty has been successfully created.', type: FacultyResponseDto })
  @UseInterceptors(FileInterceptor('image'))
  async create(@Body() createFacultyDto: PayloadFaculty, @UploadedFile() file: Express.Multer.File): Promise<FacultyResponseDto> {
    const fileUploaded = await this.uploadFile(file)
    return this.facultyService.create(createFacultyDto, fileUploaded);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a faculty' })
  @ApiResponse({ status: 200, description: 'The faculty has been successfully updated.', type: FacultyResponseDto })
  @UseInterceptors(FileInterceptor('image'))
  async update(@Param('id') id: number, @Body() updateFacultyDto: PayloadUpdateFaculty, @UploadedFile() file: Express.Multer.File ): Promise<FacultyResponseDto> {
    const fileUploaded = await this.uploadFile(file)
    return this.facultyService.update(+id, updateFacultyDto, fileUploaded);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a faculty' })
  @ApiResponse({ status: 200, description: 'The faculty has been successfully deleted.' })
  async remove(@Param('id') id: number): Promise<void> {
    return this.facultyService.remove(id);
  }

  async uploadFile(file) {
    if(!file) return null;

    let tm = Date.now();
    return await this.firestorageService.uploadFile('faculties', file, tm);
  }
}