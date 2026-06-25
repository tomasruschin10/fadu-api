import { LessThanOrEqual, Repository, MoreThanOrEqual } from 'typeorm';
import { Injectable, Inject } from '@nestjs/common';
import { Promotion } from '../../../models/promotion.entity';

@Injectable()
export class PromotionRepository {
    constructor(
        @Inject('PROMOTION_REPOSITORY')
        private promotionRepository: Repository<Promotion>
    ) {}

    async create(promotionData: Partial<Promotion>): Promise<Promotion> {
        const promotion = this.promotionRepository.create(promotionData);
        return await this.promotionRepository.save(promotion);
    }

    async findAll(faculty_id: number | null): Promise<Promotion[]> {
        const queryOptions: any = {
            relations: ['image', 'story_image']
        };

        if (faculty_id !== null && faculty_id !== undefined) {
            queryOptions.where = {
                faculty_id: faculty_id
            };
        }

        return await this.promotionRepository.find(queryOptions);
    }

    async findById(id: number): Promise<Promotion> {
        return await this.promotionRepository.findOne({
            where: { id },
            relations: ['image', 'story_image']
        });
    }

    async update(id: number, promotionData: Partial<Promotion>): Promise<Promotion> {
        await this.promotionRepository.update(id, promotionData);
        return this.findById(id);
    }

    async delete(id: number): Promise<void> {
        await this.promotionRepository.delete(id);
    }

    async findFeatured(): Promise<Promotion[]> {
        return await this.promotionRepository.find({
            where: { is_featured: true },
            relations: ['image', 'story_image']
        });
    }

    async findActive(faculty_id: number | null): Promise<Promotion[]> {
        const currentDate = new Date();

        const query = this.promotionRepository.createQueryBuilder('promotion')
            .where('promotion.start_date <= :currentDate', { currentDate })
            .andWhere('promotion.end_date >= :currentDate', { currentDate })
            .leftJoinAndSelect('promotion.image', 'image')
            .leftJoinAndSelect('promotion.story_image', 'story_image');

        if (faculty_id) {
            query.andWhere('promotion.faculty_id = :faculty_id', { faculty_id });
        }

        const promotions = await query.getMany();
        return promotions;
    }

    async findByBusinessName(businessName: string): Promise<Promotion[]> {
        return await this.promotionRepository.find({
            where: { business_name: businessName },
            relations: ['image']
        });
    }

    async findByDiscountPercentage(percentage: number): Promise<Promotion[]> {
        return await this.promotionRepository.find({
            where: { discount_percentage: percentage },
            relations: ['image']
        });
    }
}