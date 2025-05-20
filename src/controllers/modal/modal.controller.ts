import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ModalService } from './modal.service';
import { PayloadModal } from './interfaces/modal.interface';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { Modal } from 'src/models/modal.entity';

@ApiTags('Modals')
@Controller('modals')
export class ModalController {
  constructor(private readonly modalService: ModalService) {}

  @Get()
  @ApiOperation({ summary: 'Get all modals' })
  @ApiResponse({ status: 200, description: 'Return all modals.', type: [Modal] })
  async findAll() {
    return this.modalService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a modal by id' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'Return the modal.', type: Modal })
  @ApiResponse({ status: 404, description: 'Modal not found.' })
  async findOne(@Param('id') id: string) {
    return this.modalService.findOne(+id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new modal' })
  // @ApiBody({ type: PayloadModal })
  @ApiResponse({ status: 201, description: 'The modal has been successfully created.', type: Modal })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  async create(@Body() createModalDto: PayloadModal) {
    return this.modalService.create(createModalDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a modal' })
  @ApiParam({ name: 'id', type: 'number' })
  // @ApiBody({ type: PayloadModal })
  @ApiResponse({ status: 200, description: 'The modal has been successfully updated.', type: Modal })
  @ApiResponse({ status: 404, description: 'Modal not found.' })
  async update(@Param('id') id: string, @Body() updateModalDto: PayloadModal) {
    return this.modalService.update(+id, updateModalDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a modal' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'The modal has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Modal not found.' })
  async remove(@Param('id') id: string) {
    return this.modalService.remove(+id);
  }
}