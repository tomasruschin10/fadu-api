import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, UseInterceptors, UploadedFile, Req } from '@nestjs/common';
import { ModalService } from './modal.service';
import { PayloadModal } from './interfaces/modal.interface';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { Modal } from 'src/models/modal.entity';
import { ModalDto } from './dto/modal-response.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { FirestorageService } from '../firestorage/firestorage.service';

@ApiTags('Modals')
@Controller('modals')
@UseGuards(JwtAuthGuard)
export class ModalController {
  constructor(
    private readonly modalService: ModalService,
    private readonly firestorageService: FirestorageService,
  ) {}

  @Get('all')
  @ApiOperation({ summary: 'Get all modals' })
  @ApiResponse({ status: 200, description: 'Return all modals.', type: [Modal] })
  async findAll(@Req() req) {
    const facultyId = req['facultyId'];
    return this.modalService.findAll(facultyId);
  }

  @Get('active')
  @ApiOperation({ summary: 'Get all active modals' })
  @ApiResponse({ status: 200, description: 'Return active modal for user.', type: ModalDto })
  async findActiveModals(@Req() req) {
    const userId = req.user.userId;
    return this.modalService.getActiveModalsForUser(+userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a modal by id' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the modal.', type: ModalDto })
  @ApiResponse({ status: 404, description: 'Modal not found.' })
  async findOne(@Param('id') id: string) {
    return this.modalService.findOne(+id);
  }

  @Post('create')
  @ApiOperation({ summary: 'Create a new modal' })
  @ApiBody({ type: ModalDto })
  @ApiResponse({ status: 201, description: 'The modal has been successfully created.', type: Modal })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @UseInterceptors(FileInterceptor('image'))
  async create(@Body() createModalDto: PayloadModal, @UploadedFile() file: Express.Multer.File, @Req() req) {
    const fileUploaded = await this.uploadFile(file)
    const facultyId = req['facultyId'];
    createModalDto.faculty_id = facultyId;
    return this.modalService.create(createModalDto, fileUploaded);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a modal' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiBody({ type: ModalDto })
  @ApiResponse({ status: 200, description: 'The modal has been successfully updated.', type: Modal })
  @ApiResponse({ status: 404, description: 'Modal not found.' })
  @UseInterceptors(FileInterceptor('image'))
  async update(@Param('id') id: string, @Body() updateModalDto: PayloadModal, @UploadedFile() file: Express.Multer.File) {
    const fileUploaded = await this.uploadFile(file)
    return this.modalService.update(+id, updateModalDto, fileUploaded);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a modal' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'The modal has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Modal not found.' })
  async remove(@Param('id') id: string) {
    return this.modalService.remove(+id);
  }

  async uploadFile(file) {
    if(!file) return null;

    let tm = Date.now();
    return await this.firestorageService.uploadFile('modals', file, tm);
  }
}