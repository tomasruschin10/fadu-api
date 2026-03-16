import {
  HttpStatus,
  Injectable,
  HttpException,
  BadRequestException,
} from "@nestjs/common";
import { ImageRepository } from "src/modules/database/repositories/imageRepository.service";
import { NoticeRepository } from "../../modules/database/repositories/noticeRepository.service";
import { FirestorageService } from "../firestorage/firestorage.service";
import { Promotion } from "src/models/promotion.entity";
import { UserInteractionRepository } from "src/modules/database/repositories/userInteraction.repository";

@Injectable()
export class NoticeService {
  constructor(
    private readonly noticeRepository: NoticeRepository,
    private readonly userInteractionRepository: UserInteractionRepository,
    private readonly imageRepository: ImageRepository,
    private readonly firestorageService: FirestorageService,
  ) {}

  async create(request: any, image) {
    request.image_id = (await this.imageRepository.create(image)).id;
    if (request.promotion_id && request.promotion_id !== null) {
      request.promotion_id =
        request.promotion_id === "null" ? null : +request.promotion_id;
    } else {
      request.promotion_id = null;
    }
    const notice = await this.noticeRepository.create(request);
    if (!notice) throw new BadRequestException(["incorrect data"]);

    return await this.noticeRepository.getById(notice.id);
  }

  async getAll(active, faculty_id: number | null) {
    const notices = await this.noticeRepository.getAll(active, faculty_id);
    return notices;
  }

  async getById(id: number) {
    const notice = await this.noticeRepository.getById(id);
    return notice;
  }

  async update(id: number, request: any, file) {
    if (request.promotion_id && request.promotion_id !== null) {
      request.promotion_id =
        request.promotion_id === "null" ? null : +request.promotion_id;
    } else {
      request.promotion_id = null;
    }
    let notice = await this.noticeRepository.update(id, request);
    if (file) {
      await this.deleteFirebase(notice.image_id);
      await this.imageRepository.update(notice.image_id, file);
    }

    return await this.noticeRepository.getById(notice.id);
  }

  async delete(id: number) {
    const notice = await this.noticeRepository.getById(id);
    const imageId = notice.image_id || notice.image?.id;

    await this.userInteractionRepository.deleteByNewsId(notice.id);
    await this.noticeRepository.delete(notice.id);

    if (imageId) {
      try {
        await this.deleteFirebase(imageId);
      } catch (error) {
        console.error("Error deleting firebase image:", error);
      }

      try {
        await this.imageRepository.delete(imageId);
      } catch (error) {
        console.error("Error deleting image record:", error);
      }
    }

    return { statusCode: 200, message: "removed" };
  }

  async deleteFirebase(image_id) {
    let image = await this.imageRepository.getById(image_id);

    image ? await this.firestorageService.remove(image.name) : null;
    return true;
  }
}
