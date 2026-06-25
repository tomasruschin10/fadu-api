import {
  HttpStatus,
  Injectable,
  HttpException,
  BadRequestException,
} from "@nestjs/common";
import { Promotion } from "../../models/promotion.entity";
import { PromotionInteractionRepository } from "../../modules/database/repositories/promotionInteraction.repository";
import { PromotionRepository } from "src/modules/database/repositories/promotion.repository";
import { plainToClass } from "class-transformer";
import { ResponsePromotionDto } from "./dto/promotion.dto";
import { ImageRepository } from "src/modules/database/repositories/imageRepository.service";
import { UserInteractionRepository } from "@/modules/database/repositories/userInteraction.repository";
import { FirestorageService } from "../firestorage/firestorage.service";

@Injectable()
export class PromotionService {
  constructor(
    private promotionRepository: PromotionRepository,
    private promotionInteractionRepository: PromotionInteractionRepository,
    private readonly userInteractionRepository: UserInteractionRepository,
    private firestorageService: FirestorageService,
    private readonly imageRepository: ImageRepository,
  ) {}

  async create(
    promotionData: Partial<Promotion>,
    image?: { url: string; name: string },
    storyImage?: { url: string; name: string },
  ): Promise<ResponsePromotionDto> {
    if (image) {
      promotionData.image_id = (await this.imageRepository.create(image)).id;
    } else {
      promotionData.image_id = null;
    }
    if (storyImage) {
      promotionData.story_image_id = (await this.imageRepository.create(storyImage)).id;
    } else {
      promotionData.story_image_id = null;
    }
    if (typeof promotionData.is_featured !== "boolean") {
      promotionData.is_featured = promotionData.is_featured === "1";
    }
    const promotion = await this.promotionRepository.create(promotionData);
    return this.toResponseDto(promotion);
  }

  async getAll(faculty_id: number | null): Promise<ResponsePromotionDto[]> {
    const promotions = await this.promotionRepository.findAll(faculty_id);
    return promotions.map((promotion) => this.toResponseDto(promotion));
  }

  async getById(id: number): Promise<ResponsePromotionDto> {
    const promotion = await this.promotionRepository.findById(id);
    if (!promotion) {
      throw new HttpException("Promotion not found", HttpStatus.NOT_FOUND);
    }
    return this.toResponseDto(promotion);
  }

  async update(
    id: number,
    promotionData: Partial<Promotion>,
    image?: { url: string; name: string },
    storyImage?: { url: string; name: string },
  ): Promise<ResponsePromotionDto> {
    const promotion = await this.promotionRepository.findById(id);

    // image: misma lógica original — reemplaza si viene, no toca si no viene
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

    // story_image: misma lógica — reemplaza si viene, no toca si no viene
    if (storyImage) {
      if (promotion.story_image_id) {
        await this.imageRepository.update(promotion.story_image_id, storyImage);
        promotionData.story_image_id = promotion.story_image_id;
      } else {
        const newStoryImage = await this.imageRepository.create(storyImage);
        promotionData.story_image_id = newStoryImage.id;
      }
    } else {
      promotionData.story_image_id = promotion.story_image_id ?? null;
    }

    if (typeof promotionData.is_featured !== "boolean") {
      promotionData.is_featured = promotionData.is_featured === "1";
    }
    Object.assign(promotion, promotionData);
    const updatedPromotion = await this.promotionRepository.update(
      id,
      promotion,
    );
    return this.toResponseDto(updatedPromotion);
  }

  async delete(id: number): Promise<void> {
    const promotion = await this.promotionRepository.findById(id);

    if (!promotion) {
      throw new HttpException("error! record not found", HttpStatus.NOT_FOUND);
    }

    const imageId = promotion.image_id || promotion.image?.id;
    const storyImageId = promotion.story_image_id || promotion.story_image?.id;

    await this.userInteractionRepository.deleteByPromotionId(promotion.id);
    await this.promotionRepository.delete(promotion.id);

    if (imageId) {
      await this.deleteFirebase(imageId);
      await this.imageRepository.delete(imageId);
    }

    // solo borra story_image si existe (promos viejas tienen null)
    if (storyImageId) {
      await this.deleteFirebase(storyImageId);
      await this.imageRepository.delete(storyImageId);
    }

    return;
  }

  async getFeaturedPromotions(): Promise<ResponsePromotionDto[]> {
    const promotions = await this.promotionRepository.findFeatured();
    return promotions.map((promotion) => this.toResponseDto(promotion));
  }

  async getActivePromotions(
    faculty_id: number | null,
  ): Promise<ResponsePromotionDto[]> {
    const promotions = await this.promotionRepository.findActive(faculty_id);
    return promotions.map((promotion) => this.toResponseDto(promotion));
  }

  async addInteraction(
    userId: number,
    promotionId: number,
    interactionType: string,
  ): Promise<void> {
    await this.promotionInteractionRepository.create(
      userId,
      promotionId,
      interactionType,
    );
  }

  async getPromotionInteractions(promotionId: number): Promise<any[]> {
    return await this.promotionInteractionRepository.getInteractionsByPromotion(
      promotionId,
    );
  }

  private toResponseDto(promotion: Promotion): ResponsePromotionDto {
    return plainToClass(ResponsePromotionDto, promotion, {
      excludeExtraneousValues: true,
    });
  }

  async deleteFirebase(image_id: number) {
    if (!image_id) return true;

    try {
      const image = await this.imageRepository.getById(image_id);

      if (!image || !image.name) {
        return true;
      }

      await this.firestorageService.remove(image.name);
    } catch (error) {
      console.error("Error deleting image from Firebase:", error);
    }

    return true;
  }
}
