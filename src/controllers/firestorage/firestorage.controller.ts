import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, Query, UseGuards, BadRequestException } from '@nestjs/common';
import { FirestorageService } from './firestorage.service';
import { CreateFirestorageDto } from './dto/create-firestorage.dto';
import { UpdateFirestorageDto } from './dto/update-firestorage.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { Express } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

const ALLOWED_MIME = /^(image\/(jpeg|png|webp|gif)|application\/pdf)$/;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_BUCKETS = ['profile', 'offers', 'resources', 'opinions', 'blog'];

@Controller('firestorage')
export class FirestorageController {
  constructor(private readonly firestorageService: FirestorageService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.firestorageService.findAll();
  }

  @Post(':bucket')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(@Param('bucket') bucket: string, @UploadedFile() file: any) {
    if (!file) throw new BadRequestException('File is required');
    if (!ALLOWED_BUCKETS.includes(bucket)) throw new BadRequestException('Invalid bucket');
    if (!ALLOWED_MIME.test(file.mimetype)) throw new BadRequestException('File type not allowed');
    if (file.size > MAX_FILE_SIZE) throw new BadRequestException('File too large (max 5MB)');

    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    file.originalname = safeName;

    return this.firestorageService.uploadFile(bucket, file);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() updateFirestorageDto: UpdateFirestorageDto) {
    return this.firestorageService.update(+id, updateFirestorageDto);
  }

  @Delete('delete')
  @UseGuards(JwtAuthGuard)
  remove(@Query('bucket') bucket: string) {
    return this.firestorageService.remove(bucket);
  }
}
