import { LessThanOrEqual, Repository } from 'typeorm';
import { PaidBanner } from '@/models/paidBanner.entity';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PayloadPaidBanner } from '@/controllers/paidBanner/interface/paidBanner.interface';
import { BannerLocation } from '@/controllers/paidBanner/paidBanner.enum';

@Injectable()
export class PaidBannerRepository {
  constructor(
    @Inject("PAID_BANNER_REPOSITORY")
    private paidBannerRepository: Repository<PaidBanner>,
  ) {}

  async findOneById(id: number): Promise<PaidBanner> {
    const banner = await this.paidBannerRepository.findOne(id);
    if (!banner) {
      throw new NotFoundException(`PaidBanner with ID "${id}" not found`);
    }
    return banner;
  }

  async findAll(faculty_id: number | null): Promise<PaidBanner[]> {
    return this.paidBannerRepository.find({
      relations: ['image', 'faculty', 'career'],
      where: { faculty_id },
      order: { order: 'ASC' },
    });
  }
  async findBannersByFacultyAndCareer(
    facultyId: number | null,
    careerId: number | null,
    location: keyof typeof BannerLocation = 'ALL'
  ): Promise<PaidBanner[]> {
    const currentDate = new Date();
    
    const queryBuilder = this.paidBannerRepository.createQueryBuilder('banner')
      .leftJoinAndSelect('banner.image', 'image')
      .leftJoinAndSelect('banner.faculty', 'faculty')
      .leftJoinAndSelect('banner.career', 'career')
      .where('DATE(banner.date_start) <= DATE(:currentDate)', { currentDate })
      .andWhere('DATE(banner.date_end) >= DATE(:currentDate)', { currentDate })
      .orderBy('banner.order', 'ASC');

    if (facultyId) {
      queryBuilder.andWhere('banner.faculty_id = :facultyId', { facultyId });
    }

    if (careerId) {
      queryBuilder.andWhere('(banner.career_id = :careerId OR banner.career_id IS NULL)', { careerId });
    }

    // Filtrar por ubicación: mostrar banners con location=ALL o con la ubicación específica
    if (location === 'ALL') {
      queryBuilder.andWhere('banner.location = :locationAll', { locationAll: BannerLocation.ALL });
    } else {
      queryBuilder.andWhere('(banner.location = :locationAll OR banner.location = :locationSpecific)', 
        { 
          locationAll: BannerLocation.ALL, 
          locationSpecific: BannerLocation[location] 
        }
      );
    }

    return await queryBuilder.getMany();
  }

  async create(bannerPayload: PayloadPaidBanner): Promise<PaidBanner> {
    const banner = this.paidBannerRepository.create(bannerPayload);
    return await this.paidBannerRepository.save(banner);
  }

  async update(id: number, bannerPayload: PayloadPaidBanner): Promise<PaidBanner> {
    // Check if bannerPayload has any properties to update
    if (!bannerPayload || Object.keys(bannerPayload).length === 0) {
      throw new Error('Update payload cannot be empty');
    }
    
    const banner = await this.findOneById(id);
    
    // Update the banner object with the new values
    const updatedBanner = Object.assign(banner, bannerPayload);
    
    // Save the updated banner
    await this.paidBannerRepository.save(updatedBanner);
    
    return await this.findOneById(id);
  }

  async delete(id: number): Promise<void> {
    await this.paidBannerRepository.delete(id);
  }
}
