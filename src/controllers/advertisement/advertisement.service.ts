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
@Injectable()
export class AdvertisementService {
  constructor(
    private readonly advertisementRepository: AdvertisementRepository,
    private readonly imageRepository: ImageRepository,
    private firestorageService: FirestorageService,
    private careerRepository: CareerRepository,
  ) {}

  async create(request: any, file, faculty_id: number | null) {
    const image = await this.imageRepository.create(file);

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

  async getAll(active, faculty_id: number | null) {
    const advertisements = await this.advertisementRepository.getAll(
      active,
      faculty_id,
    );
    return advertisements;
  }

  async getByKey(key, career_id) {
    const career = await this.careerRepository.getById(career_id);
    const faculty_id = career?.faculty_id || null;
    const advertisements = await this.advertisementRepository.getByKey(
      key,
      career_id,
      faculty_id,
    );
    return advertisements;
  }

  async getById(id: number) {
    const advertisement = await this.advertisementRepository.getById(id);
    return advertisement;
  }

  async update(id: number, request: any, file) {
    request.career_id = request.career_id == "null" ? null : request.career_id;
    request.promotion_id =
      request.promotion_id == "null" ? null : +request.promotion_id;
    const advertisement = await this.advertisementRepository.update(
      id,
      request,
    );

    if (file) {
      await this.deleteFirebase(advertisement.image_id);
      await this.imageRepository.update(advertisement.image_id, file);
    }

    return await this.advertisementRepository.getById(advertisement.id);
  }

  async delete(id: number) {
    const advertisement = await this.advertisementRepository.delete(id);
    await this.deleteFirebase(advertisement.image_id);
    await this.imageRepository.delete(advertisement.image_id);

    return { statusCode: 200, message: "removed" };
  }

  async deleteFirebase(image_id) {
    let image = await this.imageRepository.getById(image_id);

    image ? await this.firestorageService.remove(image.name) : null;
    return true;
  }
}
