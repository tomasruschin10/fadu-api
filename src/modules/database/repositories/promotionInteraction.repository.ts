import { Injectable, Inject } from '@nestjs/common';
import { Repository } from 'typeorm';
import { PromotionInteraction } from '../../../models/promotionInteraction.entity';

@Injectable()
export class PromotionInteractionRepository {
    constructor(
        @Inject('PROMOTION_INTERACTION_REPOSITORY')
        private promotionInteractionRepository: Repository<PromotionInteraction>
    ) {}

    async create(userId: number, promotionId: number, interactionType: string): Promise<PromotionInteraction> {
        const interaction = new PromotionInteraction();
        interaction.user_id = userId;
        interaction.promotion_id = promotionId;
        interaction.interaction_type = interactionType;
        return this.promotionInteractionRepository.save(interaction);
    }

    async getInteractionsByPromotion(promotionId: number): Promise<PromotionInteraction[]> {
        return this.promotionInteractionRepository.find({
            where: { promotion_id: promotionId },
            relations: ['user']
        });
    }

    async getInteractionsByUser(userId: number): Promise<PromotionInteraction[]> {
        return this.promotionInteractionRepository.find({
            where: { user_id: userId },
            relations: ['promotion']
        });
    }
}