import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { UserInteraction } from "../../../models/userInteraction.entity";

@Injectable()
export class UserInteractionRepository {
  constructor(
    @Inject("USER_INTERACTION_REPOSITORY")
    private userInteractionRepository: Repository<UserInteraction>,
  ) {}

  async create(
    userInteraction: Partial<UserInteraction>,
  ): Promise<UserInteraction> {
    const newInteraction =
      this.userInteractionRepository.create(userInteraction);
    return this.userInteractionRepository.save(newInteraction);
  }

  async findById(id: number): Promise<UserInteraction> {
    return this.userInteractionRepository.findOne({ where: { id } });
  }

  async findByUserId(userId: number): Promise<UserInteraction[]> {
    return this.userInteractionRepository.find({ where: { user_id: userId } });
  }

  async findByContentTypeAndId(
    contentType: "promotion" | "news" | "advertisement" | "modal",
    contentId: number,
    section_name?: string,
  ): Promise<UserInteraction[]> {
    return this.userInteractionRepository.find({
      where: {
        content_type: contentType,
        ...(contentType === "promotion" && { promotion_id: contentId }),
        ...(contentType === "news" && { news_id: contentId }),
        ...(contentType === "advertisement" && { advertisement_id: contentId }),
        ...(contentType === "modal" && { modal_id: contentId }),
        ...(section_name && { section_name }),
      },
    });
  }

  async update(
    id: number,
    userInteraction: Partial<UserInteraction>,
  ): Promise<UserInteraction> {
    await this.userInteractionRepository.update(id, userInteraction);
    return this.findById(id);
  }

  async delete(id: number): Promise<void> {
    await this.userInteractionRepository.delete(id);
  }

  async getInteractionCountByContentType(contentType: string): Promise<number> {
    return this.userInteractionRepository.count({
      where: { content_type: contentType },
    });
  }

  async getMostInteractedContent(
    contentType: "promotion" | "news" | "advertisement" | "modal",
    limit: number = 10,
  ): Promise<any[]> {
    const idField = `${contentType}_id`;
    return this.userInteractionRepository
      .createQueryBuilder("interaction")
      .select(`interaction.${idField}`, "contentId")
      .addSelect("COUNT(*)", "interactionCount")
      .where("interaction.content_type = :contentType", { contentType })
      .groupBy(`interaction.${idField}`)
      .orderBy("interactionCount", "DESC")
      .limit(limit)
      .getRawMany();
  }

  async listUserInteractionsForPanel(
    page: number = 1,
    limit: number = 10,
    sortBy: string = "created_at",
    order: "ASC" | "DESC" = "DESC",
    filters?: {
      email?: string;
      contentType?: string;
      interactionType?: string;
      startDate?: string;
      endDate?: string;
    },
  ): Promise<{ interactions: UserInteraction[]; total: number }> {
    const query = this.userInteractionRepository
      .createQueryBuilder("interaction")
      .leftJoinAndSelect("interaction.user", "user")
      .leftJoinAndSelect("interaction.promotion", "promotion")
      .leftJoinAndSelect("interaction.notice", "notice")
      .leftJoinAndSelect("interaction.advertisement", "advertisement")
      .leftJoinAndSelect("interaction.modal", "modal")
      .leftJoinAndSelect("interaction.offer", "offer");

    if (filters) {
      if (filters.email) {
        query.andWhere("user.email = :email", { email: filters.email });
      }
      if (filters.contentType) {
        query.andWhere("interaction.content_type = :contentType", {
          contentType: filters.contentType,
        });
      }
      if (filters.interactionType) {
        query.andWhere("interaction.interaction_type = :interactionType", {
          interactionType: filters.interactionType,
        });
      }
      if (filters.startDate && filters.endDate) {
        const parseDate = (dateString: string) => {
          const [day, month, year] = dateString.split("-").map(Number);
          return new Date(year, month - 1, day);
        };

        const startDate = parseDate(filters.startDate);
        const endDate = parseDate(filters.endDate);
        endDate.setHours(23, 59, 59, 999);

        query.andWhere(
          "interaction.created_at BETWEEN :startDate AND :endDate",
          { startDate, endDate },
        );
      }
    }

    const [interactions, total] = await query
      .orderBy(`interaction.${sortBy}`, order)
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { interactions, total };
  }

  async getAllUserInteractionsForExport(filters?: {
    email?: string;
    contentType?: string;
    interactionType?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<UserInteraction[]> {
    const query = this.userInteractionRepository
      .createQueryBuilder("interaction")
      .leftJoinAndSelect("interaction.user", "user")
      .leftJoinAndSelect("interaction.promotion", "promotion")
      .leftJoinAndSelect("interaction.notice", "notice")
      .leftJoinAndSelect("interaction.advertisement", "advertisement")
      .leftJoinAndSelect("interaction.modal", "modal")
      .leftJoinAndSelect("interaction.offer", "offer");

    if (filters) {
      if (filters.email) {
        query.andWhere("user.email = :email", { email: filters.email });
      }
      if (filters.contentType) {
        query.andWhere("interaction.content_type = :contentType", {
          contentType: filters.contentType,
        });
      }
      if (filters.interactionType) {
        query.andWhere("interaction.interaction_type = :interactionType", {
          interactionType: filters.interactionType,
        });
      }
      if (filters.startDate && filters.endDate) {
        const parseDate = (dateString: string) => {
          const [day, month, year] = dateString.split("-").map(Number);
          return new Date(year, month - 1, day);
        };

        const startDate = parseDate(filters.startDate);
        const endDate = parseDate(filters.endDate);
        endDate.setHours(23, 59, 59, 999);

        query.andWhere(
          "interaction.created_at BETWEEN :startDate AND :endDate",
          { startDate, endDate },
        );
      }
    }

    return query.getMany();
  }

  async deleteInteractionsForUser(userId: number): Promise<void> {
    await this.userInteractionRepository.delete({ user_id: userId });
  }

  async deleteByAdvertisementId(advertisementId: number) {
    return await this.userInteractionRepository.delete({
      advertisement_id: advertisementId,
    });
  }

  async deleteByOfferId(offerId: number) {
    return await this.userInteractionRepository.delete({
      offer_id: offerId,
    });
  }

  async deleteByNewsId(newsId: number) {
    return await this.userInteractionRepository.delete({
      news_id: newsId,
    });
  }

  async deleteByPromotionId(promotionId: number) {
    return await this.userInteractionRepository.delete({
      promotion_id: promotionId,
    });
  }
}
