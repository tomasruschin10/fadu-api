import { 
  Body, 
  Controller, 
  Delete, 
  Get, 
  Param, 
  ParseIntPipe, 
  Post, 
  Put, 
  Query, 
  Req, 
  UploadedFile, 
  UseInterceptors 
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { PaidBannerService } from './paidBanner.service';
import { PaidBannerResponseDto } from './dto/paidBanner-response.dto';
import { PayloadPaidBanner } from './interface/paidBanner.interface';
import { BannerLocation } from './paidBanner.enum';
import { FirestorageService } from '../firestorage/firestorage.service';

@ApiTags('Paid Banners')
@Controller('paid-banners')
export class PaidBannerController {
  constructor(
    private readonly paidBannerService: PaidBannerService,
    private readonly firestorageService: FirestorageService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all paid banners' })
  @ApiResponse({ status: 200, description: 'Return all paid banners', type: [PaidBannerResponseDto] })
  async getAllPaidBanners(
    @Req() req,
  ): Promise<PaidBannerResponseDto[]> {
    const facultyId = req['facultyId'];
    return this.paidBannerService.getAllPaidBanners(facultyId || null);
  }

  @Get('active')
  @ApiOperation({ summary: 'Get paid banners by faculty and career' })
  @ApiResponse({ status: 200, description: 'Return paid banners by faculty and career', type: [PaidBannerResponseDto] })
  @ApiQuery({ name: 'careerId', required: true, type: Number })
  @ApiQuery({ name: 'location', required: false, enum: BannerLocation })
  async getPaidBannersByFacultyAndCareer(
    @Req() req,
    @Query('careerId') careerId: number,
    @Query('location') location?: keyof typeof BannerLocation,
  ): Promise<PaidBannerResponseDto[]> {
    location = location? location : null;
    const facultyId = req['facultyId'];
    return this.paidBannerService.getPaidBannersByFacultyAndCareer(
      facultyId,
      careerId ? careerId : null,
      location || null,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a paid banner by ID' })
  @ApiResponse({ status: 200, description: 'Return the paid banner', type: PaidBannerResponseDto })
  @ApiResponse({ status: 404, description: 'Paid banner not found' })
  @ApiParam({ name: 'id', description: 'Paid banner ID' })
  async getPaidBannerById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PaidBannerResponseDto> {
    return this.paidBannerService.getPaidBannerById(id);
  }

  @Post('create')
  @ApiOperation({ summary: 'Create a new paid banner' })
  @ApiResponse({ status: 201, description: 'The paid banner has been created', type: PaidBannerResponseDto })
  @UseInterceptors(FileInterceptor('image'))
  async createPaidBanner(
    @Body() payload: PayloadPaidBanner,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<PaidBannerResponseDto> {
    const fileUploaded = await this.uploadFile(file)
    return this.paidBannerService.createPaidBanner(payload, fileUploaded);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a paid banner' })
  @ApiResponse({ status: 200, description: 'The paid banner has been updated', type: PaidBannerResponseDto })
  @ApiResponse({ status: 404, description: 'Paid banner not found' })
  @ApiParam({ name: 'id', description: 'Paid banner ID' })
  @UseInterceptors(FileInterceptor('image'))
  async updatePaidBanner(
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: PayloadPaidBanner,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<PaidBannerResponseDto> {

    const image = file ? await this.uploadFile(file) : null;
    return this.paidBannerService.updatePaidBanner(id, payload, image);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a paid banner' })
  @ApiResponse({ status: 200, description: 'The paid banner has been deleted' })
  @ApiResponse({ status: 404, description: 'Paid banner not found' })
  @ApiParam({ name: 'id', description: 'Paid banner ID' })
  async deletePaidBanner(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.paidBannerService.deletePaidBanner(id);
  }

  async uploadFile(file) {
    if(!file) return null;

    let tm = Date.now();
    return await this.firestorageService.uploadFile('paidBanners', file, tm);
  }
}