import { HttpStatus, Injectable, HttpException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Promotion } from '../../models/promotion.entity';
import { PromotionInteractionRepository } from '../../modules/database/repositories/promotionInteraction.repository';
import { PromotionRepository } from 'src/modules/database/repositories/promotion.repository';
import { plainToClass } from 'class-transformer';
import { ResponsePromotionDto } from './dto/promotion.dto';
import { ImageRepository } from 'src/modules/database/repositories/imageRepository.service';

@Injectable()
export class PromotionService {
    constructor(
        private promotionRepository: PromotionRepository,
        private promotionInteractionRepository: PromotionInteractionRepository,
        private readonly imageRepository: ImageRepository,
    ) {}

    async create(promotionData: Partial<Promotion>, image?: {url:string, name:string}): Promise<ResponsePromotionDto> {
        if (image) {
            promotionData.image_id = (await this.imageRepository.create(image)).id;
        } else {
            promotionData.image_id = null;
        }
        if (typeof promotionData.is_featured !== 'boolean') {
            promotionData.is_featured = promotionData.is_featured === '1'
        }
        const promotion = await this.promotionRepository.create(promotionData);
        return this.toResponseDto(promotion);
    }

    async getAll(faculty_id: number | null): Promise<ResponsePromotionDto[]> {
        const promotions = await this.promotionRepository.findAll(faculty_id)
        return promotions.map(promotion => this.toResponseDto(promotion));
    }

    async getById(id: number): Promise<ResponsePromotionDto> {
        const promotion = await this.promotionRepository.findById(id);
        if (!promotion) {
            throw new HttpException('Promotion not found', HttpStatus.NOT_FOUND);
        }
        return this.toResponseDto(promotion);;
    }

    async update(id: number, promotionData: Partial<Promotion>, image?: {url:string, name:string}): Promise<ResponsePromotionDto> {
        const promotion = await this.promotionRepository.findById(id);
        if (image) {
            if (promotion.image_id) {
                await this.imageRepository.update(promotion.image_id, image);
                promotionData.image_id = promotion.image_id;
            } else {
                const newImage = await this.imageRepository.create(image);
                promotionData.image_id = newImage.id;
            }
        } else {
            promotionData.image_id = promotion.image_id ?? null;
        }
        if (typeof promotionData.is_featured !== 'boolean') {
            promotionData.is_featured = promotionData.is_featured === '1'
        }
        Object.assign(promotion, promotionData);
        const updatedPromotion = await this.promotionRepository.update(id, promotion);
        return this.toResponseDto(updatedPromotion);
    }

    async delete(id: number): Promise<void> {
        await this.promotionRepository.delete(id);
        return 
    }

    async getFeaturedPromotions(): Promise<ResponsePromotionDto[]> {
        const promotions = await this.promotionRepository.findFeatured()
        return promotions.map(promotion => this.toResponseDto(promotion));
    }

    async getActivePromotions(faculty_id: number | null): Promise<ResponsePromotionDto[]> {
      const promotions = await this.promotionRepository.findActive(faculty_id)
      return promotions.map(promotion => this.toResponseDto(promotion));
    }

    async addInteraction(userId: number, promotionId: number, interactionType: string): Promise<void> {
      await this.promotionInteractionRepository.create(userId, promotionId, interactionType);
    }

    async getPromotionInteractions(promotionId: number): Promise<any[]> {
        return await this.promotionInteractionRepository.getInteractionsByPromotion(promotionId);
    }

    private toResponseDto(promotion: Promotion): ResponsePromotionDto {
        return plainToClass(ResponsePromotionDto, promotion, { excludeExtraneousValues: true });
    }
}