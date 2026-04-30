import { Injectable, NotFoundException } from '@nestjs/common';
import { UserInteractionRepository } from '../../modules/database/repositories/userInteraction.repository';
import { UserInteraction } from '../../models/userInteraction.entity';
import { UserInteractionResponseDto } from './dto/user-interactions.dto';
import { plainToClass } from 'class-transformer';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';
import { OfferRepository } from '../../modules/database/repositories/offerRepository.service';

@Injectable()
export class UserInteractionService {
  constructor(
    private readonly userInteractionRepository: UserInteractionRepository,
    private readonly offerRepository: OfferRepository,
  ) {}

  async createInteraction(interactionData: Partial<UserInteraction>): Promise<UserInteractionResponseDto> {
    const interaction = await this.userInteractionRepository.create(interactionData);
    const content_id = interaction.promotion_id || interaction.news_id || interaction.advertisement_id;
    return this.toResponseDto(interaction, content_id);
  }

  async getInteractionById(id: number): Promise<UserInteractionResponseDto> {
    const interaction = await this.userInteractionRepository.findById(id);
    if (!interaction) {
      throw new NotFoundException(`Interaction with ID ${id} not found`);
    }
    const content_id = interaction.promotion_id || interaction.news_id || interaction.advertisement_id || interaction.modal_id;
    return this.toResponseDto(interaction, content_id);
  }

  async getUserInteractions(userId: number): Promise<UserInteraction[]> {
    return this.userInteractionRepository.findByUserId(userId);
  }

  async getContentInteractions(contentType: "promotion" | "news" | "advertisement" | "modal", contentId: number): Promise<UserInteraction[]> {
    return this.userInteractionRepository.findByContentTypeAndId(contentType, contentId);
  }

  async deleteInteraction(id: number): Promise<void> {
    await this.getInteractionById(id); // Verifica si existe
    return this.userInteractionRepository.delete(id);
  }

  async getInteractionCountByContentType(contentType: string): Promise<number> {
    return this.userInteractionRepository.getInteractionCountByContentType(contentType);
  }

  async getMostInteractedContent(contentType: "promotion" | "news" | "advertisement" | "modal", limit: number = 10): Promise<any[]> {
    return this.userInteractionRepository.getMostInteractedContent(contentType, limit);
  }

  async recordInteraction(userId: number, contentType: string, contentId: number, interactionType: string, section_name?: string): Promise<UserInteractionResponseDto> {
    const interactionData: Partial<UserInteraction> = {
      user_id: userId,
      content_type: contentType,
      interaction_type: interactionType,
    };

    switch (contentType) {
      case 'promotion':
        interactionData.promotion_id = contentId;
        break;
      case 'news':
        interactionData.news_id = contentId;
        break;
      case 'advertisement':
        interactionData.advertisement_id = contentId;
        break;
      case 'modal':
        interactionData.modal_id = contentId;
        break;
      case 'offer':
        const offerExists = await this.offerRepository.existsById(contentId);
        if (!offerExists) {
          console.warn(`[UserInteraction] offer_id=${contentId} not found in offers table — skipping insert to avoid FK constraint failure`);
          return null;
        }
        interactionData.offer_id = contentId;
        break;
      case 'banner':
        interactionData.banner_id = contentId;
        break;
      default:
        interactionData.section_name = section_name;
    }

    const data = await this.createInteraction(interactionData);
    return data
  }

  async listUserInteractionsForPanel(
    page: number,
    limit: number,
    sortBy: string,
    order: 'ASC' | 'DESC',
    filters?: { email?: string; contentType?: string; interactionType?: string, startDate?:string, endDate?: string }
  ) :Promise<PaginationResponseDto<UserInteractionResponseDto[]>> {
    const { interactions, total } = await this.userInteractionRepository.listUserInteractionsForPanel(page, limit, sortBy, order, filters);
    const parsedInteractions = interactions.map(interaction => {
      const content_id = interaction.promotion_id || interaction.news_id || interaction.advertisement_id || interaction.modal_id;
      return this.toResponseDto(interaction, content_id);
    });
    return {
      data: parsedInteractions,
      meta: {
        current_page: +page,
        per_page: +limit,
        total_pages: Math.ceil(total / limit),
        total_elements: total,
        next_page: +page < Math.ceil(+total / +limit) ? +page + 1 : null,
        previous_page: page > 1? page - 1 : null,
      },
    }
  }


  async getAllUserInteractionsForExport(filters?: { email?: string; contentType?: string; interactionType?: string; startDate?: string; endDate?: string }): Promise<UserInteraction[]> {
    return this.userInteractionRepository.getAllUserInteractionsForExport(filters);
  }

  async deleteInteractionsForUser(userId: number): Promise<void> {
    await this.userInteractionRepository.deleteInteractionsForUser(userId);
  }

  private toResponseDto(interaction: UserInteraction, content_id:number): UserInteractionResponseDto {
    return plainToClass(UserInteractionResponseDto, {...interaction, content_id }, { excludeExtraneousValues: true, });
  }
}