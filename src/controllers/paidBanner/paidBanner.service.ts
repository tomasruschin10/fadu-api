import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PaidBannerRepository } from 'src/modules/database/repositories/paidBanner.repository';
import { ImageRepository } from 'src/modules/database/repositories/imageRepository.service';
import { PaidBanner } from '@/models/paidBanner.entity';
import { PaidBannerResponseDto } from './dto/paidBanner-response.dto';
import { plainToClass } from 'class-transformer';
import { BannerLocation } from './paidBanner.enum';
import { PayloadPaidBanner } from './interface/paidBanner.interface';

@Injectable()
export class PaidBannerService {
  private readonly logger = new Logger(PaidBannerService.name);

  constructor(
    private readonly paidBannerRepository: PaidBannerRepository,
    private readonly imageRepository: ImageRepository,
  ) {}

  private logInfo(method: string, message: string, data?: any) {
    const timestamp = new Date().toISOString();
    const dataInfo = data ? JSON.stringify(data, null, 2) : 'No additional data';

    const logMessage = `
[INFO] ${timestamp} - ${this.constructor.name}.${method}
Message: ${message}
Data: ${dataInfo}
----------------------------------------`;

    this.logger.log(logMessage);
  }

  private logError(method: string, message: string, error: any, context?: any) {
    const timestamp = new Date().toISOString();
    const errorMessage = error instanceof Error ? error.stack : JSON.stringify(error);
    const contextInfo = context ? JSON.stringify(context, null, 2) : 'No additional context';

    const logMessage = `
[ERROR] ${timestamp} - ${PaidBannerService.name}.${method}
Message: ${message}
Error: ${errorMessage}
Context: ${contextInfo}
----------------------------------------`;

    this.logger.error(logMessage);
  }

  private toDto(paidBanner: PaidBanner): PaidBannerResponseDto {
    return plainToClass(PaidBannerResponseDto, paidBanner, { excludeExtraneousValues: true });
  }

  async getAllPaidBanners(facultyId: number | null): Promise<PaidBannerResponseDto[]> {
    this.logInfo('getAllPaidBanners', 'Fetching all paid banners', { facultyId });
    const paidBanners = await this.paidBannerRepository.findAll(facultyId);
    return paidBanners.map((paidBanner) => this.toDto(paidBanner));
  }

  async getPaidBannerById(id: number): Promise<PaidBannerResponseDto> {
    this.logInfo('getPaidBannerById', 'Fetching paid banner by ID', { id });
    const paidBanner = await this.paidBannerRepository.findOneById(id);
    if (!paidBanner) {
      throw new NotFoundException(`Paid banner with ID "${id}" not found`);
    }
    return this.toDto(paidBanner);
  }

  async getPaidBannersByFacultyAndCareer(
    facultyId: number | null,
    careerId: number | null,
    location: null | keyof typeof BannerLocation,
  ): Promise<PaidBannerResponseDto[]> {
    this.logInfo(
      'getPaidBannersByFacultyAndCareer',
      'Fetching paid banners by faculty and career',
      { facultyId, careerId },
    );
    const paidBanners = await this.paidBannerRepository.findBannersByFacultyAndCareer(
      facultyId,
      careerId,
      location,
    );
    return paidBanners.map((paidBanner) => this.toDto(paidBanner));
  }

  async deletePaidBanner(id: number): Promise<void> {
    this.logInfo('deletePaidBanner', 'Deleting paid banner by ID', { id });
    await this.paidBannerRepository.delete(id);
  }

  async createPaidBanner(PayloadPaidBanner: PayloadPaidBanner, image: {url:string, name:string} | null): Promise<PaidBannerResponseDto> {
    this.logInfo('createPaidBanner', 'Creating new paid banner', PayloadPaidBanner);
    if (image) {
      PayloadPaidBanner.image_id = (await this.imageRepository.create(image)).id;
    } else {
      PayloadPaidBanner.image_id = null;
    }
    const createdBanner = await this.paidBannerRepository.create(PayloadPaidBanner);
    return this.toDto(createdBanner);
  }

  async updatePaidBanner(
    id: number,
    updatePayloadPaidBanner: PayloadPaidBanner,
    image: {url:string, name:string} | null,
  ): Promise<PaidBannerResponseDto> {
    this.logInfo('updatePaidBanner', 'Updating paid banner by ID', { id });
    const originalPaidBanner = await this.paidBannerRepository.findOneById(id);
    if (image) {
      updatePayloadPaidBanner.image_id = (await this.imageRepository.create(image)).id;
    } else {
      updatePayloadPaidBanner.image_id = originalPaidBanner.image_id;
    }
    const updatedBanner = await this.paidBannerRepository.update(id, updatePayloadPaidBanner);
    return this.toDto(updatedBanner);
  }
}