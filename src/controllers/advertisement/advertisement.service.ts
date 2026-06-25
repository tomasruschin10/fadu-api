import {
  HttpStatus,
  Injectable,
  HttpException,
  BadRequestException,
} from "@nestjs/common";
import { ImageRepository } from "src/modules/database/repositories/imageRepository.service";
import { AdvertisementRepository } from "../../modules/database/repositories/advertisementRepository.service";
import { FirestorageService } from "../firestorage/firestorage.service";
import { CareerRepository } from "@/modules/database/repositories/careerRepository.service";
import { UserInteractionRepository } from "@/modules/database/repositories/userInteraction.repository";
@Injectable()
export class AdvertisementService {
  constructor(
    private readonly advertisementRepository: AdvertisementRepository,
    private readonly imageRepository: ImageRepository,
    private readonly userInteractionRepository: UserInteractionRepository,
    private firestorageService: FirestorageService,
    private careerRepository: CareerRepository,
  ) {}

  async create(request: any, file, storyFile: any, faculty_id: number | null) {
    const image = await this.imageRepository.create(file);
    const storyImage = storyFile ? await this.imageRepository.create(storyFile) : null;

    const data: any = {
      url: request.url,
      title: request.title,
      partner_id: request.partner_id ? +request.partner_id : null,
      career_id:
        request.career_id !== undefined &&
        request.career_id !== null &&
        request.career_id !== "" &&
        request.career_id !== "null"
          ? +request.career_id
          : null,
      date_start: request.date_start,
      date_end: request.date_end,
      image_id: image.id,
      story_image_id: storyImage ? storyImage.id : null,
      order: request.order ? +request.order : 0,
      promotion_id:
        request.promotion_id !== undefined &&
        request.promotion_id !== null &&
        request.promotion_id !== "" &&
        request.promotion_id !== "null"
          ? +request.promotion_id
          : null,
      key: request.key,
      faculty_id: faculty_id,
    };

    const advertisement = await this.advertisementRepository.create(data);

    if (!advertisement) {
      throw new BadRequestException(["incorrect data"]);
    }

    return await this.advertisementRepository.getById(advertisement.id);
  }

  async getAll(
    active: string,
    career_id: number | null,
    faculty_id: number | null,
  ) {
    return await this.advertisementRepository.getAll(
      active,
      career_id,
      faculty_id,
    );
  }

  async getByKey(
    key: string,
    career_id: number | null,
    faculty_id: number | null,
    active?: string,
  ) {
    return await this.advertisementRepository.getByKey(
      key,
      career_id,
      faculty_id,
      active,
    );
  }

  async getById(id: number) {
    const advertisement = await this.advertisementRepository.getById(id);
    return advertisement;
  }

  async update(id: number, request: any, file?, storyFile?) {
    request.career_id = request.career_id == "null" ? null : request.career_id;
    request.promotion_id =
      request.promotion_id == "null" ? null : +request.promotion_id;

    // Capture story_image_id BEFORE update so we can delete it from Firebase after
    let currentStoryImageId: number | null = null;
    if (request.remove_story === "true") {
      const current = await this.advertisementRepository.getById(id);
      currentStoryImageId =
        current.story_image_id || current.story_image?.id || null;
    }

    const advertisement = await this.advertisementRepository.update(
      id,
      request,
    );

    if (file) {
      await this.deleteFirebase(advertisement.image_id);
      await this.imageRepository.update(advertisement.image_id, file);
    }

    if (storyFile) {
      // New story upload takes priority: update or create
      if (advertisement.story_image_id) {
        await this.deleteFirebase(advertisement.story_image_id);
        await this.imageRepository.update(advertisement.story_image_id, storyFile);
      } else {
        const storyImage = await this.imageRepository.create(storyFile);
        await this.advertisementRepository.update(id, { story_image_id: storyImage.id } as any);
      }
    } else if (request.remove_story === "true" && currentStoryImageId) {
      // No new story file: delete existing story from Firebase + DB
      await this.deleteFirebase(currentStoryImageId);
      await this.imageRepository.delete(currentStoryImageId);
    }

    return await this.advertisementRepository.getById(advertisement.id);
  }

  async delete(id: number) {
    const advertisement = await this.advertisementRepository.getById(id);
    const imageId = advertisement.image_id || advertisement.image?.id;
    const storyImageId = advertisement.story_image_id || advertisement.story_image?.id;

    await this.userInteractionRepository.deleteByAdvertisementId(
      advertisement.id,
    );
    await this.advertisementRepository.delete(advertisement.id);

    if (imageId) {
      await this.deleteFirebase(imageId);
      await this.imageRepository.delete(imageId);
    }

    if (storyImageId) {
      await this.deleteFirebase(storyImageId);
      await this.imageRepository.delete(storyImageId);
    }

    return { statusCode: 200, message: "removed" };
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
